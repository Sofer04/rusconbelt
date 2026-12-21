import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const REALM = 'Rusconbelt Private';

function applyNoIndex(response: NextResponse): NextResponse {
  if (process.env.PRIVATE_SITE === 'true') {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
  }
  return response;
}

async function timingSafeEqualString(a: string, b: string): Promise<boolean> {
  const encoder = new TextEncoder();
  const [digestA, digestB] = await Promise.all([
    crypto.subtle.digest('SHA-256', encoder.encode(a)),
    crypto.subtle.digest('SHA-256', encoder.encode(b)),
  ]);
  const bytesA = new Uint8Array(digestA);
  const bytesB = new Uint8Array(digestB);
  let diff = bytesA.length ^ bytesB.length;
  for (let i = 0; i < bytesA.length; i += 1) {
    diff |= bytesA[i] ^ bytesB[i];
  }
  return diff === 0;
}

function parseBasicAuth(header: string | null): { user: string; pass: string } | null {
  if (!header) return null;
  const match = header.match(/^Basic\s+([A-Za-z0-9+/=]+)$/i);
  if (!match) return null;

  try {
    const binary = atob(match[1]);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    const decoded = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    const separator = decoded.indexOf(':');
    if (separator === -1) return null;
    return {
      user: decoded.slice(0, separator),
      pass: decoded.slice(separator + 1),
    };
  } catch {
    return null;
  }
}

export async function proxy(request: NextRequest) {
  const authUser = process.env.SITE_AUTH_USER;
  const authPass = process.env.SITE_AUTH_PASS;

  if (authUser && authPass) {
    const credentials = parseBasicAuth(request.headers.get('authorization'));
    const userOk = credentials ? await timingSafeEqualString(credentials.user, authUser) : false;
    const passOk = credentials ? await timingSafeEqualString(credentials.pass, authPass) : false;

    if (!userOk || !passOk) {
      const denied = new NextResponse('Authentication required', {
        status: 401,
        headers: {
          'WWW-Authenticate': `Basic realm="${REALM}", charset="UTF-8"`,
          'Cache-Control': 'no-store',
          'Content-Type': 'text/plain; charset=utf-8',
        },
      });
      return applyNoIndex(denied);
    }
  }

  return applyNoIndex(NextResponse.next());
}

export const config = {
  matcher: ['/:path*'],
};
