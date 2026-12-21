import { NextRequest, NextResponse } from 'next/server';

const MAX_BODY_BYTES = 32 * 1024; // 32 KB
const MAX_ITEMS = 50;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 10;
const RATE_LIMIT_MAX_KEYS = 5_000;

const CONTROL_CHARS_RE = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g;
const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;

const rateLimitStore = new Map<string, number[]>();

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate',
};

interface InquiryItemPayload {
  sku: string;
  title: string;
  quantity: number;
  comment?: string;
}

export interface InquiryErrors {
  name?: string;
  contact?: string;
  email?: string;
  phone?: string;
  consent?: string;
}

function jsonResponse(body: unknown, status = 200, extraHeaders?: Record<string, string>) {
  return NextResponse.json(body, {
    status,
    headers: {
      ...NO_STORE_HEADERS,
      ...extraHeaders,
    },
  });
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first && first.length <= 64) return first;
  }
  const realIp = req.headers.get('x-real-ip')?.trim();
  if (realIp && realIp.length <= 64) return realIp;
  return 'unknown';
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const cutoff = now - RATE_LIMIT_WINDOW_MS;

  if (rateLimitStore.size > RATE_LIMIT_MAX_KEYS) {
    for (const [key, timestamps] of rateLimitStore.entries()) {
      const recent = timestamps.filter((t) => t > cutoff);
      if (recent.length === 0) {
        rateLimitStore.delete(key);
      } else {
        rateLimitStore.set(key, recent);
      }
    }
    if (rateLimitStore.size > RATE_LIMIT_MAX_KEYS) {
      const oldestKey = rateLimitStore.keys().next().value;
      if (oldestKey) rateLimitStore.delete(oldestKey);
    }
  }

  const prev = rateLimitStore.get(ip) ?? [];
  const recent = prev.filter((t) => t > cutoff);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldestInWindow = recent[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldestInWindow + RATE_LIMIT_WINDOW_MS - now) / 1000));
    rateLimitStore.set(ip, recent);
    return { allowed: false, retryAfterSec };
  }

  recent.push(now);
  rateLimitStore.set(ip, recent);
  return { allowed: true, retryAfterSec: 0 };
}

function isSameOriginAllowed(req: NextRequest): boolean {
  const secFetchSite = req.headers.get('sec-fetch-site');
  if (secFetchSite === 'cross-site') {
    return false;
  }

  const originHeader = req.headers.get('origin');
  if (!originHeader) {
    return true;
  }

  let originUrl: URL;
  try {
    originUrl = new URL(originHeader);
  } catch {
    return false;
  }

  const requestHost = req.headers.get('x-forwarded-host') ?? req.headers.get('host');
  if (requestHost && originUrl.host.toLowerCase() === requestHost.toLowerCase()) {
    return true;
  }

  const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configuredSiteUrl) {
    try {
      const siteUrl = new URL(configuredSiteUrl);
      if (originUrl.host.toLowerCase() === siteUrl.host.toLowerCase()) {
        return true;
      }
    } catch {
      // ignore invalid env value
    }
  }

  return false;
}

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(CONTROL_CHARS_RE, '').trim().slice(0, maxLen);
}

function isPrivateOrBlockedHost(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (
    host === '169.254.169.254' ||
    host === 'metadata.google.internal' ||
    host === '0.0.0.0' ||
    host === '::'
  ) {
    return true;
  }

  if (process.env.NODE_ENV === 'production') {
    if (host === 'localhost' || host === '127.0.0.1' || host === '::1') {
      return true;
    }
  }

  // IPv4 private ranges
  const ipv4Match = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    const a = Number(ipv4Match[1]);
    const b = Number(ipv4Match[2]);
    if (a === 10) return true;
    if (a === 127 && process.env.NODE_ENV === 'production') return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 0) return true;
  }

  // IPv6 local/link-local
  if (host.startsWith('fc') || host.startsWith('fd') || host.startsWith('fe80:')) {
    return true;
  }

  return false;
}

function validateEndpointUrl(raw: string): URL | null {
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    return null;
  }

  if (process.env.NODE_ENV === 'production') {
    if (parsed.protocol !== 'https:') return null;
  } else if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return null;
  }

  if (parsed.username || parsed.password) {
    return null;
  }

  if (isPrivateOrBlockedHost(parsed.hostname)) {
    return null;
  }

  return parsed;
}

function normalizeItems(raw: unknown): InquiryItemPayload[] {
  if (!Array.isArray(raw)) return [];
  const normalized: InquiryItemPayload[] = [];

  for (const entry of raw.slice(0, MAX_ITEMS)) {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) continue;
    const record = entry as Record<string, unknown>;
    const sku = cleanString(record.sku, 80);
    const title = cleanString(record.title, 200);
    if (!sku && !title) continue;

    const rawQty = typeof record.quantity === 'number' ? record.quantity : Number(record.quantity);
    const quantity = Number.isFinite(rawQty)
      ? Math.max(1, Math.min(9999, Math.floor(rawQty)))
      : 1;
    const comment = cleanString(record.comment, 500);

    normalized.push({
      sku,
      title,
      quantity,
      ...(comment ? { comment } : {}),
    });
  }

  return normalized;
}

export async function GET() {
  const endpointRaw = process.env.FORM_ENDPOINT?.trim() ?? '';
  const isConfigured = Boolean(endpointRaw && validateEndpointUrl(endpointRaw));
  return jsonResponse({
    mode: isConfigured ? 'production' : 'test',
    configured: isConfigured,
  });
}

export async function POST(req: NextRequest) {
  if (!isSameOriginAllowed(req)) {
    return jsonResponse(
      { ok: false, mode: 'error', message: 'Запрос с недоверенного источника отклонён.' },
      403
    );
  }

  const contentType = req.headers.get('content-type') ?? '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return jsonResponse(
      { ok: false, mode: 'error', message: 'Ожидается формат данных application/json.' },
      415
    );
  }

  const contentLengthHeader = req.headers.get('content-length');
  if (contentLengthHeader) {
    const declaredLength = Number(contentLengthHeader);
    if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
      return jsonResponse(
        { ok: false, mode: 'error', message: 'Размер запроса превышает допустимый лимит (32 КБ).' },
        413
      );
    }
  }

  const clientIp = getClientIp(req);
  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    return jsonResponse(
      {
        ok: false,
        mode: 'error',
        message: 'Слишком много запросов. Повторите попытку через минуту.',
      },
      429,
      { 'Retry-After': String(rate.retryAfterSec) }
    );
  }

  let rawText: string;
  try {
    rawText = await req.text();
  } catch {
    return jsonResponse(
      { ok: false, mode: 'error', message: 'Не удалось прочитать тело запроса.' },
      400
    );
  }

  if (Buffer.byteLength(rawText, 'utf8') > MAX_BODY_BYTES) {
    return jsonResponse(
      { ok: false, mode: 'error', message: 'Размер запроса превышает допустимый лимит (32 КБ).' },
      413
    );
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return jsonResponse(
      { ok: false, mode: 'error', message: 'Некорректный формат данных запроса.' },
      400
    );
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return jsonResponse(
      { ok: false, mode: 'error', message: 'Ожидается JSON-объект с данными формы.' },
      400
    );
  }

  const body = parsed as Record<string, unknown>;

  // Honeypot anti-spam check
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return jsonResponse(
      { ok: false, mode: 'validation', message: 'Некорректные данные формы.' },
      400
    );
  }

  // Reject unexpected non-string types on string fields to avoid silent coercion or 500s
  const stringFieldKeys = ['name', 'phone', 'email', 'company', 'city', 'subject', 'message'] as const;
  for (const key of stringFieldKeys) {
    const val = body[key];
    if (val !== undefined && val !== null && typeof val !== 'string') {
      return jsonResponse(
        { ok: false, mode: 'error', message: `Поле «${key}» должно быть строкой.` },
        400
      );
    }
  }

  const name = cleanString(body.name, 120);
  const phone = cleanString(body.phone, 32);
  const email = cleanString(body.email, 160);
  const company = cleanString(body.company, 160);
  const city = cleanString(body.city, 100);
  const subject = cleanString(body.subject, 200) || 'Заявка с сайта Русконбельт';
  const message = cleanString(body.message, 2000);
  const consent = body.consent === true;
  const items = normalizeItems(body.items);

  const errors: InquiryErrors = {};
  const phoneDigits = phone.replace(/\D/g, '');

  if (name.length < 2) {
    errors.name = 'Укажите имя (минимум 2 символа).';
  }

  if (!phone && !email) {
    errors.contact = 'Укажите телефон или электронную почту для обратной связи.';
  } else {
    if (phone && (phoneDigits.length < 10 || phoneDigits.length > 15)) {
      errors.phone = 'Введите корректный номер телефона (от 10 до 15 цифр).';
    }
    if (email && !EMAIL_RE.test(email)) {
      errors.email = 'Введите корректный адрес электронной почты.';
    }
  }

  if (!consent) {
    errors.consent = 'Необходимо согласие на обработку персональных данных.';
  }

  if (Object.keys(errors).length > 0) {
    return jsonResponse(
      { ok: false, mode: 'validation', errors, message: 'Проверьте правильность заполнения полей.' },
      400
    );
  }

  const normalizedPayload = {
    name,
    phone,
    email,
    company,
    city,
    subject,
    message,
    items,
    submittedAt: new Date().toISOString(),
  };

  const endpointRaw = process.env.FORM_ENDPOINT?.trim() ?? '';
  const endpointUrl = endpointRaw ? validateEndpointUrl(endpointRaw) : null;

  if (!endpointUrl) {
    return jsonResponse(
      {
        ok: false,
        mode: 'test',
        validated: true,
        message:
          'Форма работает в тестовом режиме: серверный адрес приёма заявок (FORM_ENDPOINT) не подключён или не соответствует требованиям безопасности. Данные успешно прошли проверку, но реальная заявка компании не отправлена.',
        payloadSummary: {
          name: normalizedPayload.name,
          phone: normalizedPayload.phone || undefined,
          email: normalizedPayload.email || undefined,
          city: normalizedPayload.city || undefined,
          subject: normalizedPayload.subject,
          itemsCount: normalizedPayload.items.length,
        },
      },
      200
    );
  }

  try {
    const authHeader = process.env.FORM_AUTH_HEADER?.trim();
    const upstream = await fetch(endpointUrl.toString(), {
      method: 'POST',
      redirect: 'error',
      headers: {
        'Content-Type': 'application/json',
        ...(authHeader ? { Authorization: authHeader } : {}),
      },
      body: JSON.stringify(normalizedPayload),
      signal: AbortSignal.timeout(10_000),
    });

    if (!upstream.ok) {
      return jsonResponse(
        {
          ok: false,
          mode: 'production',
          message:
            'Сервер приёма заявок вернул ошибку. Пожалуйста, свяжитесь с нами по телефону +7 (495) 234-23-57 или напишите на info@rusconbelt.ru.',
        },
        502
      );
    }

    return jsonResponse(
      {
        ok: true,
        mode: 'production',
        message: 'Заявка получена сервером. Менеджер свяжется с вами в рабочее время.',
      },
      200
    );
  } catch {
    return jsonResponse(
      {
        ok: false,
        mode: 'production',
        message:
          'Не удалось связаться с сервером приёма заявок. Повторите попытку позже или позвоните: +7 (495) 234-23-57.',
      },
      502
    );
  }
}
