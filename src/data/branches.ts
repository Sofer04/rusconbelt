export interface Branch {
  id: string;
  city: string;
  regionLabel: string;
  legalName: string;
  address: string;
  postalAddress?: string;
  inn?: string;
  kpp?: string;
  phones: string[];
  email: string;
  hours: string;
  serviceHours: string;
  isHeadOffice?: boolean;
}

function resolveSiteUrl(raw: string | undefined): string {
  const fallback = 'https://www.rusconbelt.ru';
  if (!raw) return fallback;
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.origin;
    }
  } catch {
    // ignore invalid NEXT_PUBLIC_SITE_URL
  }
  return fallback;
}

export const SITE_INFO = {
  brandName: 'Русконбельт',
  legalName: 'ООО «Русконбельт»',
  tagline: 'Всё для конвейера',
  primaryPhone: '+7 (495) 234-23-57',
  secondaryPhone: '+7 (495) 234-88-03',
  primaryEmail: 'info@rusconbelt.ru',
  officeHours: 'Пн–Пт: 8:30–17:00',
  serviceHours: 'Сервис: 24/7, без выходных',
  foundedYear: 1996,
  inn: '7722605720',
  kpp: '772201001',
  legalAddress: '111024, г. Москва, ул. Авиамоторная, д. 44, стр. 1',
  postalAddress: '109202, г. Москва, а/я 96',
  siteUrl: resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
};

export const BRANCHES: Branch[] = [
  {
    id: 'moscow',
    city: 'Москва',
    regionLabel: 'Центральный офис, производство и склад',
    legalName: 'ООО «Русконбельт»',
    address: '111024, г. Москва, ул. Авиамоторная, д. 44, стр. 1',
    postalAddress: '109202, г. Москва, а/я 96',
    inn: '7722605720',
    kpp: '772201001',
    phones: ['+7 (495) 234-23-57', '+7 (495) 234-88-03'],
    email: 'info@rusconbelt.ru',
    hours: 'Пн–Пт: 8:30–17:00',
    serviceHours: 'Сервисный выезд 24/7',
    isHeadOffice: true,
  },
  {
    id: 'spb',
    city: 'Санкт-Петербург',
    regionLabel: 'Филиал в Северо-Западном регионе',
    legalName: 'ООО «Русконбельт»',
    address: 'г. Санкт-Петербург, ул. Трефолева, д. 2, лит. БН, БЦ «Порт», офис 310',
    phones: ['+7 (812) 380-25-44', '+7 (921) 762-87-84'],
    email: 'spb@rusconbelt.ru',
    hours: 'Пн–Пт: 8:30–17:00',
    serviceHours: 'Сервисный выезд 24/7',
  },
  {
    id: 'samara',
    city: 'Самара',
    regionLabel: 'Поволжское представительство',
    legalName: 'ООО «Русконбельт СМ»',
    address: 'г. Самара, ул. Новоурицкая, д. 3А',
    phones: ['+7 (846) 200-17-34', '+7 (846) 977-77-94'],
    email: 'samara@rusconbelt.ru',
    hours: 'Пн–Пт: 8:30–17:00',
    serviceHours: 'Сервисный выезд 24/7',
  },
  {
    id: 'kazan',
    city: 'Казань',
    regionLabel: 'Региональный представитель',
    legalName: 'Представительство в Казани',
    address: 'г. Казань, ул. Родины, д. 7, корп. 6',
    phones: ['+7 (843) 567-17-77', '+7 (843) 567-17-76'],
    email: 'info@promeks.pro',
    hours: 'По предварительному согласованию',
    serviceHours: 'Поддержка через сервисную службу 24/7',
  },
  {
    id: 'krasnodar',
    city: 'Краснодар',
    regionLabel: 'Региональный представитель',
    legalName: 'Представительство в Краснодаре',
    address: 'г. Краснодар, Ростовское шоссе, 22/4',
    phones: ['+7 (861) 203-41-50', '+7 (988) 955-81-07'],
    email: 'beltmaster@mail.ru',
    hours: 'По предварительному согласованию',
    serviceHours: 'Поддержка через сервисную службу 24/7',
  },
  {
    id: 'ekaterinburg',
    city: 'Екатеринбург',
    regionLabel: 'Представительство на Урале',
    legalName: 'ООО «Русконбельт»',
    address: 'г. Екатеринбург, ул. Энгельса, 36',
    phones: ['+7 (982) 605-12-06'],
    email: 'info@rusconbelt.ru',
    hours: 'По предварительному согласованию',
    serviceHours: 'Сервисный выезд 24/7',
  },
  {
    id: 'novosibirsk',
    city: 'Новосибирск',
    regionLabel: 'Региональный представитель в Сибири',
    legalName: 'Представительство в Новосибирске',
    address: 'г. Новосибирск, ул. Писарева, 125, офис 2',
    phones: ['+7 (383) 224-62-12'],
    email: 'info@megabelt.ru',
    hours: 'По предварительному согласованию',
    serviceHours: 'Поддержка через сервисную службу 24/7',
  },
  {
    id: 'ufa',
    city: 'Уфа',
    regionLabel: 'Представительство в Башкортостане',
    legalName: 'ООО «Русконбельт»',
    address: 'г. Уфа, ул. Маршала Жукова, 22',
    phones: ['+7 (919) 610-42-90'],
    email: 'info@rusconbelt.ru',
    hours: 'По предварительному согласованию',
    serviceHours: 'Сервисный выезд 24/7',
  },
  {
    id: 'penza',
    city: 'Пенза',
    regionLabel: 'Региональный представитель',
    legalName: 'Представительство в Пензе',
    address: 'г. Пенза, ул. Калинина, д. 118',
    phones: ['+7 (841) 220-39-34', '+7 (987) 517-35-75'],
    email: 'rpk.mk@yandex.ru',
    hours: 'По предварительному согласованию',
    serviceHours: 'Поддержка через сервисную службу 24/7',
  },
  {
    id: 'rostov',
    city: 'Ростов-на-Дону (Батайск)',
    regionLabel: 'Региональный представитель на Юге',
    legalName: 'Представительство в Батайске',
    address: 'г. Батайск, ул. Горького, 491В, корп. 3, офис 16',
    phones: ['+7 (978) 554-30-00', '+7 (928) 770-86-70'],
    email: 'info@iliodor.ru',
    hours: 'По предварительному согласованию',
    serviceHours: 'Поддержка через сервисную службу 24/7',
  },
  {
    id: 'minsk',
    city: 'Минск',
    regionLabel: 'Представительство в Республике Беларусь',
    legalName: 'Представительство в Минске',
    address: 'г. Минск, ул. Шпилевского, 57, оф. 11',
    phones: ['+375 (29) 603-43-11', '+375 (17) 360-00-85'],
    email: 'info@tddenis.by',
    hours: 'По предварительному согласованию',
    serviceHours: 'Поддержка по согласованию',
  },
];

export function getBranchById(id: string): Branch {
  return BRANCHES.find((b) => b.id === id) ?? BRANCHES[0];
}
