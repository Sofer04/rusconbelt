export interface SpecItem {
  label: string;
  value: string;
  hint?: string;
}

export interface SpecGroup {
  group: string;
  items: SpecItem[];
}

export interface ProductDocument {
  title: string;
  format: string;
  url: string;
  external: true;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  title: string;
  categorySlug: string;
  subcategorySlug?: string;
  brand: string;
  shortDescription: string;
  description: string;
  image: string;
  priceMode: 'quote';
  priceNote: string;
  featured?: boolean;
  keySpecs: { label: string; value: string }[];
  specs: SpecGroup[];
  filterAttrs: Record<string, string>;
  documents?: ProductDocument[];
  relatedIndustries: string[];
  applications: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'reoclean-db',
    slug: 'reoclean-db',
    sku: 'REOclean DB',
    title: 'Гомогенная лента REOclean DB',
    categorySlug: 'gomogennye-lenty',
    subcategorySlug: 'reoclean-db',
    brand: 'REOclean',
    shortDescription: 'Тёмно-синий компаунд ТПУ с принудительным приводом зубьями зацепления и не лохматящимся арамидным кордом.',
    description:
      'Гигиеническая гомогенная конвейерная лента REOclean DB выполнена из полиэфирного термопластичного полиуретана (ТПУ) без открытых тканевых слоёв. Обладает антигидролизными и антимикробными свойствами, не впитывает влагу и жиры, подходит для прямого контакта с пищевой продукцией.',
    image: '/images/products/reoclean-db.png',
    priceMode: 'quote',
    priceNote: 'Индивидуальный расчёт по ширине, длине и исполнению',
    featured: true,
    keySpecs: [
      { label: 'Материал', value: 'ТПУ (полиэфир)' },
      { label: 'Температура', value: '−40…+100 °C' },
      { label: 'Корд', value: 'Арамидный' },
    ],
    specs: [
      {
        group: 'Конструкция и материалы',
        items: [
          { label: 'Тип ленты', value: 'Гомогенная с принудительным приводом', hint: 'Привод осуществляется через зубья зацепления на внутренней стороне без проскальзывания.' },
          { label: 'Материал компаунда', value: 'ТПУ на основе полиэфира' },
          { label: 'Армирование', value: 'Не лохматящийся арамидный корд' },
          { label: 'Цвет', value: 'Тёмно-синий (пищевой)' },
        ],
      },
      {
        group: 'Эксплуатационные свойства',
        items: [
          { label: 'Температурный диапазон', value: 'от −40 °C до +100 °C' },
          { label: 'Свойства', value: 'Антигидролизные, антимикробные' },
          { label: 'Пищевые допуски', value: 'FDA, EC 10/2011, USDA' },
        ],
      },
    ],
    filterAttrs: {
      material: 'ТПУ гомогенный',
      application: 'Пищевое',
    },
    relatedIndustries: ['pishchevaya-promyshlennost'],
    applications: ['Мясо- и птицепереработка', 'Рыба и морепродукты', 'Сырьевые и влажные участки'],
  },
  {
    id: 'flexam-pvc-food',
    slug: 'flexam-pvc-food',
    sku: 'EM 6/2 00+02 WHITE AS FG',
    title: 'Конвейерная лента ПВХ пищевая (Flexam)',
    categorySlug: 'konveyernye-lenty',
    subcategorySlug: 'konveyernaya-lenta-pvc',
    brand: 'Ammeraal Beltech',
    shortDescription: 'Пищевая ПВХ лента, устойчивая к пищевым жирам и кислотам. Поставляется под размер конвейера.',
    description:
      'Конвейерная лента серии Flexam с пищевым ПВХ-покрытием белого цвета и антистатическими свойствами. Разработана для транспортировки неупакованных и упакованных продуктов в линиях переработки и фасовки. Возможна приварка направляющих, гофробортов и поперечных захватов.',
    image: '/images/products/flexam-pvc-food.png',
    priceMode: 'quote',
    priceNote: 'Расчёт стоимости по ширине, длине и виду стыковки',
    featured: true,
    keySpecs: [
      { label: 'Покрытие', value: 'ПВХ пищевой' },
      { label: 'Пример кода', value: 'EM 6/2 00+02' },
      { label: 'Цвет', value: 'Белый (WHITE)' },
    ],
    specs: [
      {
        group: 'Конструкция (пример артикула EM 6/2 00+02 WHITE AS FG)',
        items: [
          { label: 'Тип материала', value: 'ПВХ пищевой (Flexam)' },
          { label: 'Свойства поверхности', value: 'AS (антистатическая), FG (пищевой допуск)' },
          { label: 'Стойкость', value: 'К пищевым жирам и кислотам' },
          { label: 'Цвет полотна', value: 'Белый' },
        ],
      },
      {
        group: 'Изготовление на заказ',
        items: [
          { label: 'Ширина сварки на прессах', value: '100–4000 мм' },
          { label: 'Дооснащение', value: 'Профили, гофроборт, перегородки, перфорация' },
        ],
      },
    ],
    filterAttrs: {
      material: 'ПВХ',
      application: 'Пищевое',
    },
    relatedIndustries: ['pishchevaya-promyshlennost'],
    applications: ['Хлебопекарная и кондитерская линии', 'Упаковочные конвейеры', 'Транспортировка пищевой продукции'],
  },
  {
    id: 'flexam-pvc-industrial',
    slug: 'flexam-pvc-industrial',
    sku: 'Flexam Industrial PVC',
    title: 'Конвейерная лента ПВХ общепромышленная',
    categorySlug: 'konveyernye-lenty',
    subcategorySlug: 'konveyernaya-lenta-pvc',
    brand: 'Ammeraal Beltech',
    shortDescription: 'Износостойкая непищевая лента ПВХ для логистики, деревообработки и упаковки.',
    description:
      'Универсальная синтетическая конвейерная лента с непищевым покрытием ПВХ. Применяется в складской логистике, производстве тары и упаковки, мебельной и деревообрабатывающей промышленности. Поставляется замкнутой в кольцо или открытым полотном с подготовкой под стыковку.',
    image: '/images/products/flexam-pvc-industrial.jpg',
    priceMode: 'quote',
    priceNote: 'Расчёт по размерам и нагрузке конвейера',
    keySpecs: [
      { label: 'Покрытие', value: 'ПВХ (Flexam)' },
      { label: 'Исполнение', value: 'Непищевое' },
      { label: 'Ширина прессов', value: 'до 4000 мм' },
    ],
    specs: [
      {
        group: 'Основные параметры',
        items: [
          { label: 'Материал покрытия', value: 'ПВХ непищевой' },
          { label: 'Варианты исполнения', value: 'Гладкая, структурированная, с гофробортом' },
          { label: 'Стыковка', value: 'Горячая вулканизация или механический замок' },
        ],
      },
    ],
    filterAttrs: {
      material: 'ПВХ',
      application: 'Общепромышленное',
    },
    relatedIndustries: ['logistika-pochta', 'lesnaya-i-derevoobrabatyvayushchaya', 'proizvodstvo-bumagi-i-poligrafiya'],
    applications: ['Логистические и сортировочные центры', 'Деревообработка', 'Транспортировка коробов и упаковки'],
  },
  {
    id: 'ropanyl-tpu',
    slug: 'ropanyl-tpu',
    sku: 'Ropanyl TPU',
    title: 'Полиуретановая конвейерная лента Ropanyl (TPU)',
    categorySlug: 'konveyernye-lenty',
    subcategorySlug: 'poliuretanovaya-konveyernaya-lenta-pu',
    brand: 'Ammeraal Beltech',
    shortDescription: 'Тонкая гибкая TPU лента с минимальным диаметром вала до 4 мм для ножевых разворотов.',
    description:
      'Конвейерная лента Ropanyl с термопластичным полиуретановым покрытием (TPU). Отличается высокой гибкостью, стойкостью к маслам, жирам и износу. Позволяет работать на малых диаметрах валов (до 4 мм) и ножевых переходах.',
    image: '/images/products/ropanyl-tpu.png',
    priceMode: 'quote',
    priceNote: 'Индивидуальный расчёт по ширине, длине и толщине',
    featured: true,
    keySpecs: [
      { label: 'Покрытие', value: 'TPU (Ropanyl)' },
      { label: 'Мин. вал', value: 'до 4 мм' },
      { label: 'Применение', value: 'Пищевое / упаковка' },
    ],
    specs: [
      {
        group: 'Технические параметры',
        items: [
          { label: 'Тип покрытия', value: 'Термопластичный полиуретан (TPU)' },
          { label: 'Мин. диаметр вала', value: 'до 4 мм', hint: 'Позволяет применять ленту на компактных ножевых переходах упаковочных машин.' },
          { label: 'Примеры применения', value: 'Упаковочные машины (в т. ч. Таурас-Феникс), хлебопечение' },
        ],
      },
    ],
    filterAttrs: {
      material: 'Полиуретан (TPU/PUR)',
      application: 'Пищевое',
    },
    relatedIndustries: ['pishchevaya-promyshlennost', 'tabachnaya-promyshlennost'],
    applications: ['Ножевые переходы', 'Пищевые и кондитерские линии', 'Фасовочно-упаковочное оборудование'],
  },
  {
    id: 'ropanol-pur',
    slug: 'ropanol-pur',
    sku: 'Ropanol PUR',
    title: 'Полиуретановая лента Ropanol (PUR)',
    categorySlug: 'konveyernye-lenty',
    subcategorySlug: 'poliuretanovaya-konveyernaya-lenta-pu',
    brand: 'Ammeraal Beltech',
    shortDescription: 'Импрегнированная ткань с полиуретановым покрытием PUR для участков аккумуляции продукции.',
    description:
      'Полиуретановая конвейерная лента Ropanol с низким коэффициентом трения рабочей стороны, специально предназначенная для накопительных (аккумуляционных) транспортёров и линий с поперечным сдвигом продукции.',
    image: '/images/products/ropanol-pur.jpg',
    priceMode: 'quote',
    priceNote: 'Расчёт стоимости по спецификации конвейера',
    keySpecs: [
      { label: 'Покрытие', value: 'PUR (импрегнированная ткань)' },
      { label: 'Режим', value: 'Аккумуляция' },
      { label: 'Тип', value: 'Синтетическая лента' },
    ],
    specs: [
      {
        group: 'Технические особенности',
        items: [
          { label: 'Тип покрытия', value: 'Ropanol (PUR)' },
          { label: 'Конструкция', value: 'Импрегнированная ткань' },
          { label: 'Назначение', value: 'Линии аккумуляции и накопления продукции' },
        ],
      },
    ],
    filterAttrs: {
      material: 'Полиуретан (TPU/PUR)',
      application: 'Общепромышленное',
    },
    relatedIndustries: ['pishchevaya-promyshlennost', 'logistika-pochta', 'proizvodstvo-bumagi-i-poligrafiya'],
    applications: ['Накопительные столы и конвейеры', 'Линии с боковым сдвигом груза'],
  },
  {
    id: 'soliflex-pro',
    slug: 'soliflex-pro',
    sku: 'Soliflex Pro',
    title: 'Бескордовая конвейерная лента Soliflex Pro',
    categorySlug: 'konveyernye-lenty',
    subcategorySlug: 'soliflex-pro',
    brand: 'Ammeraal Beltech',
    shortDescription: 'Гомогенная бескордовая гигиеническая лента с принудительным зубчатым приводом.',
    description:
      'Лента Soliflex Pro исключает риск расслоения и попадания волокон ткани в продукт. Гладкая поверхность упрощает санитарную мойку и сокращает расход воды и моющих средств.',
    image: '/images/products/soliflex-pro.jpg',
    priceMode: 'quote',
    priceNote: 'Подбор и расчёт по параметрам оборудования',
    keySpecs: [
      { label: 'Конструкция', value: 'Бескордовая гомогенная' },
      { label: 'Привод', value: 'Положительное зацепление' },
      { label: 'Среда', value: 'Пищевая / влажная' },
    ],
    specs: [
      {
        group: 'Описание конструкции',
        items: [
          { label: 'Серия', value: 'Soliflex Pro' },
          { label: 'Тип конструкции', value: 'Бескордовая, без открытых волокон' },
          { label: 'Преимущества', value: 'Упрощённая мойка, отсутствие проскальзывания' },
        ],
      },
    ],
    filterAttrs: {
      material: 'ТПУ гомогенный',
      application: 'Пищевое',
    },
    relatedIndustries: ['pishchevaya-promyshlennost'],
    applications: ['Переработка мяса, птицы, рыбы', 'Овощные и молочные линии'],
  },
  {
    id: 'ziplink-belt',
    slug: 'ziplink-belt',
    sku: 'Zip Link',
    title: 'Быстросъёмная конвейерная лента Zip Link',
    categorySlug: 'konveyernye-lenty',
    subcategorySlug: 'ziplink',
    brand: 'Ammeraal Beltech',
    shortDescription: 'Спиральное безметаллическое соединение для быстрой замены ленты без вулканизации.',
    description:
      'Технология Zip Link позволяет заменить конвейерную ленту в течение минут без разборки рамы конвейера и без использования горячего пресса. Отсутствие металлических частей делает соединение безопасным для металлодетекторов.',
    image: '/images/products/ziplink-belt.png',
    priceMode: 'quote',
    priceNote: 'Изготовление по размеру с интегрированным замком',
    keySpecs: [
      { label: 'Соединение', value: 'Безметаллическое Zip Link' },
      { label: 'Монтаж', value: 'Без пресса и разборки' },
      { label: 'Особенность', value: 'Совместимость с металлодетектором' },
    ],
    specs: [
      {
        group: 'Характеристики соединения',
        items: [
          { label: 'Тип стыка', value: 'Интегрированный спиральный замок Zip Link' },
          { label: 'Инструмент для монтажа', value: 'Не требуется горячая вулканизация' },
          { label: 'Срок замены', value: 'Минимальное время простоя линии' },
        ],
      },
    ],
    filterAttrs: {
      material: 'Синтетический текстиль',
      application: 'Быстрая замена',
    },
    relatedIndustries: ['pishchevaya-promyshlennost', 'logistika-pochta', 'proizvodstvo-avtomobiley'],
    applications: ['Конвейеры с ограниченным доступом', 'Линии с металлодетекторами', 'Срочная замена без остановки цеха'],
  },
  {
    id: 'airport-atex-belt',
    slug: 'airport-atex-belt',
    sku: 'Airport ATEX',
    title: 'Конвейерная лента для аэропортов (ATEX)',
    categorySlug: 'konveyernye-lenty',
    subcategorySlug: 'dlya-aeroportov',
    brand: 'Ammeraal Beltech',
    shortDescription: 'Негорючие багажные и интроскопические ленты, соответствующие директиве ATEX.',
    description:
      'Специализированные износостойкие ленты для систем обработки багажа, регистрации и досмотра в аэропортах. Изготавливаются в негорючем антистатическом исполнении с соответствием директиве ATEX.',
    image: '/images/products/airport-atex-belt.jpg',
    priceMode: 'quote',
    priceNote: 'Расчёт под тип транспортёра и стойки регистрации',
    keySpecs: [
      { label: 'Соответствие', value: 'Директива ATEX' },
      { label: 'Огнестойкость', value: 'Негорючее исполнение' },
      { label: 'Объект', value: 'Багажные линии' },
    ],
    specs: [
      {
        group: 'Требования безопасности',
        items: [
          { label: 'Директива', value: 'ATEX' },
          { label: 'Исполнение', value: 'Негорючее, износостойкое' },
          { label: 'Применение', value: 'Линии регистрации, досмотра и сортировки багажа' },
        ],
      },
    ],
    filterAttrs: {
      material: 'Синтетический текстиль',
      application: 'Аэропорты / ATEX',
    },
    relatedIndustries: ['aeroporty', 'logistika-pochta'],
    applications: ['Багажные ленты аэропортов', 'Зоны досмотра и интроскопы'],
  },
  {
    id: 'uni-acb-closed',
    slug: 'uni-acb-closed',
    sku: 'uni ACB Closed',
    title: 'Модульная лента uni ACB Closed',
    categorySlug: 'modulnye-lenty',
    subcategorySlug: 'modulnye-lenty-uni-pryamolineynye',
    brand: 'Unichains',
    shortDescription: 'Прямоидущая закрытая модульная лента из POM NL, шаг P = 40,0 мм, цвет чёрный.',
    description:
      'Модульная пластиковая конвейерная лента uni ACB Closed от Unichains для прямолинейных конвейеров. Изготовлена из износостойкого ацеталя (POM NL) с гладкой закрытой рабочей поверхностью, пинами PA 6.6 (Light Grey) и замками PA 6.6 (Orange).',
    image: '/images/products/uni-acb-closed.png',
    priceMode: 'quote',
    priceNote: 'Расчёт стоимости за м² или готовое полотно',
    featured: true,
    keySpecs: [
      { label: 'Шаг P', value: '40,0 мм (1.57")' },
      { label: 'Материал', value: 'POM NL' },
      { label: 'Поверхность', value: 'Flat / Closed' },
    ],
    specs: [
      {
        group: 'Основные характеристики',
        items: [
          { label: 'Тип модульной ленты', value: 'Прямоидущая' },
          { label: 'Тип поверхности', value: 'Flat (гладкая)' },
          { label: 'Степень открытости', value: 'Closed (закрытая)' },
          { label: 'Цвет ленты', value: 'Black (чёрный)' },
          { label: 'Материал ленты', value: 'POM NL', hint: 'Полиацеталь с низким коэффициентом трения и высокой жёсткостью.' },
          { label: 'Пин ленты / цвет', value: 'PA 6.6 / Light Grey' },
          { label: 'Замок ленты / цвет', value: 'PA 6.6 / Orange' },
        ],
      },
      {
        group: 'Геометрические размеры (мм / дюйм)',
        items: [
          { label: 'Шаг модуля P', value: '40,0 мм / 1.57"' },
          { label: 'Высота модуля по центру L', value: '11,5 мм / 0.45"' },
          { label: 'Высота профиля S', value: '0,8 мм / 0.03"' },
          { label: 'Общая высота модуля T', value: '20,0 мм / 0.79"' },
          { label: 'Радиус обратного огибания', value: '60,0 мм / 2.36"' },
          { label: 'Диаметр пина', value: '6,0 мм / 0.24"' },
        ],
      },
    ],
    filterAttrs: {
      motion: 'Прямолинейная',
      surface: 'Закрытая (Closed)',
      brand: 'Unichains',
    },
    documents: [
      {
        title: 'Подробная техническая информация uni ACB Closed (Datasheet)',
        format: 'PDF',
        url: 'https://www.rusconbelt.ru/upload/iblock/956/Datasheet_uni-ACB-C.pdf',
        external: true,
      },
    ],
    relatedIndustries: ['pishchevaya-promyshlennost', 'logistika-pochta', 'proizvodstvo-avtomobiley'],
    applications: ['Транспортировка тары и упаковки', 'Прямолинейные конвейеры', 'Линии с повышенной нагрузкой'],
  },
  {
    id: 'uni-cnb-straight',
    slug: 'uni-cnb-straight',
    sku: 'uni CNB',
    title: 'Модульная лента uni CNB',
    categorySlug: 'modulnye-lenty',
    subcategorySlug: 'modulnye-lenty-uni-pryamolineynye',
    brand: 'Unichains',
    shortDescription: 'Прямолинейная модульная лента Unichains для пищевой и упаковочной промышленности.',
    description:
      'Серия модульных лент uni CNB применяется на прямолинейных участках конвейерных систем с высокими требованиями к гигиене, лёгкости очистки и стабильности хода.',
    image: '/images/products/uni-cnb-straight.png',
    priceMode: 'quote',
    priceNote: 'Расчёт стоимости по ширине и длине полотна',
    keySpecs: [
      { label: 'Траектория', value: 'Прямолинейная' },
      { label: 'Бренд', value: 'Unichains' },
      { label: 'Тип', value: 'Модульная лента' },
    ],
    specs: [
      {
        group: 'Общие параметры',
        items: [
          { label: 'Серия', value: 'uni CNB' },
          { label: 'Торговая марка', value: 'Unichains' },
          { label: 'Исполнение', value: 'Прямоидущая' },
        ],
      },
    ],
    filterAttrs: {
      motion: 'Прямолинейная',
      surface: 'Открытая (Open)',
      brand: 'Unichains',
    },
    relatedIndustries: ['pishchevaya-promyshlennost', 'logistika-pochta'],
    applications: ['Промывка и охлаждение продукции', 'Пищевые конвейеры', 'Упаковочные линии'],
  },
  {
    id: 'uni-blb-turn',
    slug: 'uni-blb-turn',
    sku: 'uni BLB',
    title: 'Поворотная модульная лента uni BLB',
    categorySlug: 'modulnye-lenty',
    subcategorySlug: 'modulnye-lenty-uni-povorotnye',
    brand: 'Unichains',
    shortDescription: 'Радиусная поворотная модульная лента Unichains для изогнутых конвейерных трасс.',
    description:
      'Модульная лента серии uni BLB предназначена для поворотных и комбинированных трасс без перегрузки продукта между отдельными конвейерами.',
    image: '/images/products/uni-blb-turn.png',
    priceMode: 'quote',
    priceNote: 'Расчёт по внутреннему радиусу, ширине и углу поворота',
    keySpecs: [
      { label: 'Траектория', value: 'Поворотная' },
      { label: 'Бренд', value: 'Unichains' },
      { label: 'Серия', value: 'uni BLB' },
    ],
    specs: [
      {
        group: 'Общие параметры',
        items: [
          { label: 'Серия', value: 'uni BLB' },
          { label: 'Тип траектории', value: 'Поворотная / радиусная' },
          { label: 'Торговая марка', value: 'Unichains' },
        ],
      },
    ],
    filterAttrs: {
      motion: 'Поворотная',
      surface: 'Закрытая (Closed)',
      brand: 'Unichains',
    },
    relatedIndustries: ['pishchevaya-promyshlennost', 'logistika-pochta', 'proizvodstvo-bumagi-i-poligrafiya'],
    applications: ['Поворотные участки 90° и 180°', 'Спиральные и компактные трассы'],
  },
  {
    id: 'htd-288-8m',
    slug: 'htd-288-8m',
    sku: 'HTD 288 8M',
    title: 'Ремень зубчатый HTD 288 8M',
    categorySlug: 'privodnye-remni',
    subcategorySlug: 'zubchatye-remni',
    brand: 'CONTI-V SYNCHROBELT',
    shortDescription: 'Резиновый метрический зубчатый ремень Continental, длина Lw = 288 мм, 36 зубьев.',
    description:
      'Синхронный зубчатый приводной ремень профиля HTD 8M (CONTI-V SYNCHROBELT, Continental). Полукруглый профиль зуба обеспечивает плавное зацепление и равномерное распределение нагрузки при передаче крутящего момента.',
    image: '/images/products/htd-timing.png',
    priceMode: 'quote',
    priceNote: 'Цена и наличие по запросу (укажите нужную ширину ремня)',
    featured: true,
    keySpecs: [
      { label: 'Длина Lw', value: '288 мм' },
      { label: 'Шаг t', value: '8 мм' },
      { label: 'Зубья z', value: '36 шт' },
    ],
    specs: [
      {
        group: 'Идентификация',
        items: [
          { label: 'Описание / артикул', value: 'HTD 288 8M' },
          { label: 'Торговая марка', value: 'CONTI-V SYNCHROBELT' },
          { label: 'Производитель', value: 'Continental' },
          { label: 'Основной материал', value: 'Резина' },
        ],
      },
      {
        group: 'Геометрические характеристики',
        items: [
          { label: 'Расчётная длина Lw', value: '288 мм' },
          { label: 'Шаг зубьев t', value: '8 мм', hint: 'Расстояние между центрами соседних зубьев ремня.' },
          { label: 'Толщина ремня Hs', value: '5,6 мм' },
          { label: 'Высота зуба Ht', value: '3,4 мм' },
          { label: 'Число зубьев z', value: '36 шт' },
        ],
      },
    ],
    filterAttrs: {
      beltType: 'Зубчатый резиновый',
      material: 'Резина',
      brand: 'CONTI-V SYNCHROBELT',
    },
    relatedIndustries: ['proizvodstvo-avtomobiley', 'proizvodstvo-bumagi-i-poligrafiya', 'lesnaya-i-derevoobrabatyvayushchaya'],
    applications: ['Синхронные приводы станков', 'Упаковочное и фасовочное оборудование', 'Полиграфические машины'],
  },
  {
    id: 'htd-400-8m',
    slug: 'htd-400-8m',
    sku: 'HTD 400 8M',
    title: 'Ремень зубчатый HTD 400 8M',
    categorySlug: 'privodnye-remni',
    subcategorySlug: 'zubchatye-remni',
    brand: 'CONTI-V SYNCHROBELT',
    shortDescription: 'Резиновый метрический зубчатый ремень HTD 8M, длина Lw = 400 мм, 50 зубьев.',
    description:
      'Зубчатый приводной ремень HTD 400 8M линейки CONTI-V SYNCHROBELT (Continental) для синхронной передачи мощности без проскальзывания. Возможна нарезка рукава на требуемую ширину.',
    image: '/images/products/htd-timing.png',
    priceMode: 'quote',
    priceNote: 'Цена и наличие по запросу (укажите ширину)',
    keySpecs: [
      { label: 'Длина Lw', value: '400 мм' },
      { label: 'Шаг t', value: '8 мм' },
      { label: 'Зубья z', value: '50 шт' },
    ],
    specs: [
      {
        group: 'Характеристики профиля HTD 8M',
        items: [
          { label: 'Описание', value: 'HTD 400 8M' },
          { label: 'Торговая марка', value: 'CONTI-V SYNCHROBELT' },
          { label: 'Производитель', value: 'Continental' },
          { label: 'Материал', value: 'Резина' },
          { label: 'Расчётная длина Lw', value: '400 мм' },
          { label: 'Шаг зубьев t', value: '8 мм' },
          { label: 'Толщина ремня Hs', value: '5,6 мм' },
          { label: 'Высота зуба Ht', value: '3,4 мм' },
          { label: 'Число зубьев z', value: '50 шт' },
        ],
      },
    ],
    filterAttrs: {
      beltType: 'Зубчатый резиновый',
      material: 'Резина',
      brand: 'CONTI-V SYNCHROBELT',
    },
    relatedIndustries: ['proizvodstvo-avtomobiley', 'logistika-pochta', 'lesnaya-i-derevoobrabatyvayushchaya'],
    applications: ['Промышленные приводы', 'Конвейерные редукторы', 'Автоматизированные линии'],
  },
  {
    id: 'htd-560-8m',
    slug: 'htd-560-8m',
    sku: 'HTD 560 8M',
    title: 'Ремень зубчатый HTD 560 8M',
    categorySlug: 'privodnye-remni',
    subcategorySlug: 'zubchatye-remni',
    brand: 'CONTI-V SYNCHROBELT',
    shortDescription: 'Резиновый метрический зубчатый ремень HTD 8M, длина Lw = 560 мм, 70 зубьев.',
    description:
      'Зубчатый приводной ремень HTD 560 8M (CONTI-V SYNCHROBELT, Continental) для точных синхронных передач с шагом 8 мм. Поставляется под требуемую ширину шкива.',
    image: '/images/products/htd-timing.png',
    priceMode: 'quote',
    priceNote: 'Цена и наличие по запросу',
    keySpecs: [
      { label: 'Длина Lw', value: '560 мм' },
      { label: 'Шаг t', value: '8 мм' },
      { label: 'Зубья z', value: '70 шт' },
    ],
    specs: [
      {
        group: 'Характеристики профиля HTD 8M',
        items: [
          { label: 'Описание', value: 'HTD 560 8M' },
          { label: 'Торговая марка', value: 'CONTI-V SYNCHROBELT' },
          { label: 'Производитель', value: 'Continental' },
          { label: 'Материал', value: 'Резина' },
          { label: 'Расчётная длина Lw', value: '560 мм' },
          { label: 'Шаг зубьев t', value: '8 мм' },
          { label: 'Толщина ремня Hs', value: '5,6 мм' },
          { label: 'Высота зуба Ht', value: '3,4 мм' },
          { label: 'Число зубьев z', value: '70 шт' },
        ],
      },
    ],
    filterAttrs: {
      beltType: 'Зубчатый резиновый',
      material: 'Резина',
      brand: 'CONTI-V SYNCHROBELT',
    },
    relatedIndustries: ['proizvodstvo-avtomobiley', 'proizvodstvo-bumagi-i-poligrafiya'],
    applications: ['Линии розлива и упаковки', 'Приводы конвейерных секций'],
  },
  {
    id: 'synchroflex-pu',
    slug: 'synchroflex-pu',
    sku: 'Synchroflex PU',
    title: 'Зубчатый полиуретановый ремень Synchroflex',
    categorySlug: 'privodnye-remni',
    subcategorySlug: 'synchroflex',
    brand: 'Continental',
    shortDescription: 'Износостойкий полиуретановый синхронный ремень для точного позиционирования.',
    description:
      'Зубчатые ремни Synchroflex из полиуретана отличаются высокой точностью шага, низким растяжением и стойкостью к маслам и озону. Применяются в упаковочной, полиграфической и робототехнической технике.',
    image: '/images/products/synchroflex-pu.jpg',
    priceMode: 'quote',
    priceNote: 'Расчёт по профилю, длине и ширине',
    keySpecs: [
      { label: 'Материал', value: 'Полиуретан' },
      { label: 'Тип', value: 'Зубчатый синхронный' },
      { label: 'Бренд', value: 'Continental' },
    ],
    specs: [
      {
        group: 'Общие параметры',
        items: [
          { label: 'Серия', value: 'Synchroflex' },
          { label: 'Материал', value: 'Полиуретан' },
          { label: 'Производитель', value: 'Continental' },
        ],
      },
    ],
    filterAttrs: {
      beltType: 'Зубчатый полиуретановый',
      material: 'Полиуретан',
      brand: 'Continental',
    },
    relatedIndustries: ['proizvodstvo-bumagi-i-poligrafiya', 'proizvodstvo-avtomobiley', 'logistika-pochta'],
    applications: ['Линейные приводы и позиционирование', 'Упаковочные автоматы'],
  },
  {
    id: 'synchrochain-pu',
    slug: 'synchrochain-pu',
    sku: 'Synchrochain PU',
    title: 'Зубчатый полиуретановый ремень Synchrochain',
    categorySlug: 'privodnye-remni',
    subcategorySlug: 'synchrochain',
    brand: 'Continental',
    shortDescription: 'Высоконагруженный полиуретановый ремень для замены цепных передач.',
    description:
      'Зубчатые ремни Synchrochain предназначены для передачи высоких крутящих моментов и работы при ударных нагрузках без необходимости смазки и регулярной подтяжки.',
    image: '/images/products/synchrochain-pu.jpg',
    priceMode: 'quote',
    priceNote: 'Подбор по нагрузке и длине',
    keySpecs: [
      { label: 'Материал', value: 'Полиуретан' },
      { label: 'Нагрузка', value: 'Высокий момент' },
      { label: 'Бренд', value: 'Continental' },
    ],
    specs: [
      {
        group: 'Общие параметры',
        items: [
          { label: 'Серия', value: 'Synchrochain' },
          { label: 'Материал', value: 'Полиуретан' },
          { label: 'Применение', value: 'Альтернатива цепным передачам' },
        ],
      },
    ],
    filterAttrs: {
      beltType: 'Зубчатый полиуретановый',
      material: 'Полиуретан',
      brand: 'Continental',
    },
    relatedIndustries: ['lesnaya-i-derevoobrabatyvayushchaya', 'proizvodstvo-avtomobiley'],
    applications: ['Тяжёлые приводы станков', 'Деревообработка', 'Замена роликовых цепей'],
  },
  {
    id: 'v-belt-classic',
    slug: 'v-belt-classic',
    sku: 'Conti-V Classic',
    title: 'Клиновой приводной ремень',
    categorySlug: 'privodnye-remni',
    subcategorySlug: 'klinovye-remni',
    brand: 'Continental',
    shortDescription: 'Классические, узкие и с фасонным зубом клиновые ремни для промышленных передач.',
    description:
      'Клиновые приводные ремни для общепромышленного оборудования, вентиляторов, насосов, компрессоров и конвейерных приводов.',
    image: '/images/products/v-belt-classic.png',
    priceMode: 'quote',
    priceNote: 'Цена и наличие по типоразмеру',
    keySpecs: [
      { label: 'Материал', value: 'Резина' },
      { label: 'Типы', value: 'Классический / узкий' },
      { label: 'Бренд', value: 'Continental' },
    ],
    specs: [
      {
        group: 'Ассортимент',
        items: [
          { label: 'Исполнения', value: 'Классические, узкие, с фасонным зубом' },
          { label: 'Материал', value: 'Резина' },
          { label: 'Производитель', value: 'Continental' },
        ],
      },
    ],
    filterAttrs: {
      beltType: 'Клиновой',
      material: 'Резина',
      brand: 'Continental',
    },
    relatedIndustries: ['lesnaya-i-derevoobrabatyvayushchaya', 'proizvodstvo-avtomobiley'],
    applications: ['Ременные передачи общего назначения', 'Приводы вентиляторов и станков'],
  },
  {
    id: 'interroll-dm80',
    slug: 'interroll-dm80',
    sku: 'DM80',
    title: 'Мотор-барабан Interroll DM80',
    categorySlug: 'roliki-motor-barabany',
    subcategorySlug: 'motor-barabany',
    brand: 'Interroll',
    shortDescription: 'Компактный барабанный двигатель 0,033–0,120 кВт, скорость 0,048–1,515 м/с, защита IP66/IP69K.',
    description:
      'Барабанный двигатель Interroll DM80 — компактный привод, встроенный непосредственно в обечайку барабана. Высокий КПД до 83 %, герметичный корпус из стали или нержавеющей стали (IP66/IP69K). ООО «Русконбельт» выполняет гарантийный и постгарантийный ремонт.',
    image: '/images/products/interroll-dm80.png',
    priceMode: 'quote',
    priceNote: 'Расчёт по длине обечайки, скорости, мощности и футеровке',
    featured: true,
    keySpecs: [
      { label: 'Мощность', value: '0,033–0,120 кВт' },
      { label: 'Скорость', value: '0,048–1,515 м/с' },
      { label: 'Длина', value: '193–1093 мм' },
    ],
    specs: [
      {
        group: 'Привод и электрика',
        items: [
          { label: 'Мощность двигателя', value: '0,033 – 0,120 кВт' },
          { label: 'Скорость вращения', value: '0,048 – 1,515 м/с' },
          { label: 'Питание', value: '3 фазы' },
          { label: 'КПД линейки Interroll', value: 'до 83 %' },
          { label: 'Степень защиты', value: 'IP66 / IP69K', hint: 'Полная пылевлагозащита, выдерживает санитарную мойку под высоким давлением.' },
        ],
      },
      {
        group: 'Конструкция и исполнение',
        items: [
          { label: 'Планетарный механизм', value: 'Сталь' },
          { label: 'Корпус / обечайка', value: 'Сталь, нержавеющая сталь' },
          { label: 'Покрытие резиной', value: 'Чёрная, белая и синяя пищевая' },
          { label: 'Выход кабеля', value: 'Прямой, угловой, клеммная коробка' },
          { label: 'Мин. / макс. длина', value: '193 мм / 1093 мм' },
        ],
      },
    ],
    filterAttrs: {
      componentType: 'Мотор-барабан',
      protection: 'IP66 / IP69K',
    },
    relatedIndustries: ['pishchevaya-promyshlennost', 'aeroporty', 'logistika-pochta'],
    applications: ['Ленточные конвейеры', 'Весовое оборудование', 'Досмотровые линии и интроскопы'],
  },
  {
    id: 'interroll-dm113',
    slug: 'interroll-dm113',
    sku: 'DM113',
    title: 'Мотор-барабан Interroll DM113',
    categorySlug: 'roliki-motor-barabany',
    subcategorySlug: 'motor-barabany',
    brand: 'Interroll',
    shortDescription: 'Мотор-барабан серии DM для конвейеров средней нагрузки и пищевых линий.',
    description:
      'Надёжный барабанный двигатель серии Interroll DM113 для ленточных конвейеров, упаковочных линий и логистики. Доступен сервис и оригинальные комплектующие в авторизованном сервисном центре ООО «Русконбельт».',
    image: '/images/products/interroll-dm113.jpg',
    priceMode: 'quote',
    priceNote: 'Индивидуальный подбор параметров по запросу',
    keySpecs: [
      { label: 'Серия', value: 'DM113' },
      { label: 'Защита', value: 'IP66 / IP69K' },
      { label: 'КПД линейки', value: 'до 83 %' },
    ],
    specs: [
      {
        group: 'Общие параметры',
        items: [
          { label: 'Модель', value: 'Interroll DM113' },
          { label: 'Степень защиты', value: 'IP66 / IP69K' },
          { label: 'Сервис', value: 'Гарантийный и постгарантийный ремонт в ООО «Русконбельт»' },
        ],
      },
    ],
    filterAttrs: {
      componentType: 'Мотор-барабан',
      protection: 'IP66 / IP69K',
    },
    relatedIndustries: ['pishchevaya-promyshlennost', 'logistika-pochta', 'aeroporty'],
    applications: ['Пищевые конвейеры', 'Распределительные и логистические центры'],
  },
  {
    id: 'interroll-dm138',
    slug: 'interroll-dm138',
    sku: 'DM138',
    title: 'Мотор-барабан Interroll DM138',
    categorySlug: 'roliki-motor-barabany',
    subcategorySlug: 'motor-barabany',
    brand: 'Interroll',
    shortDescription: 'Барабанный двигатель для интенсивной эксплуатации в логистике и промышленности.',
    description:
      'Серия Interroll DM138 предназначена для транспортёров с повышенной нагрузкой, сортировочных линий, складских и производственных комплексов.',
    image: '/images/products/interroll-dm138.png',
    priceMode: 'quote',
    priceNote: 'Индивидуальный расчёт по ТЗ',
    keySpecs: [
      { label: 'Серия', value: 'DM138' },
      { label: 'Защита', value: 'IP66 / IP69K' },
      { label: 'Сервис', value: 'Авторизованный СЦ' },
    ],
    specs: [
      {
        group: 'Общие параметры',
        items: [
          { label: 'Модель', value: 'Interroll DM138' },
          { label: 'Степень защиты', value: 'IP66 / IP69K' },
          { label: 'Применение', value: 'Сортировочные и грузовые ленточные конвейеры' },
        ],
      },
    ],
    filterAttrs: {
      componentType: 'Мотор-барабан',
      protection: 'IP66 / IP69K',
    },
    relatedIndustries: ['logistika-pochta', 'aeroporty', 'pishchevaya-promyshlennost'],
    applications: ['Высоконагруженные ленточные конвейеры', 'Багажные системы аэропортов'],
  },
  {
    id: 'interroll-dm165i',
    slug: 'interroll-dm165i',
    sku: 'DM165i',
    title: 'Мотор-барабан Interroll DM165i',
    categorySlug: 'roliki-motor-barabany',
    subcategorySlug: 'motor-barabany',
    brand: 'Interroll',
    shortDescription: 'Мощный промышленный мотор-барабан Interroll для тяжёлых транспортёров.',
    description:
      'Барабанный двигатель серии DM165i для тяжёлых условий работы в логистических центрах, аэропортах и производственных предприятиях.',
    image: '/images/products/interroll-dm165i.png',
    priceMode: 'quote',
    priceNote: 'Расчёт стоимости по конфигурации',
    keySpecs: [
      { label: 'Серия', value: 'DM165i' },
      { label: 'Защита', value: 'IP66 / IP69K' },
      { label: 'Бренд', value: 'Interroll' },
    ],
    specs: [
      {
        group: 'Общие параметры',
        items: [
          { label: 'Модель', value: 'Interroll DM165i' },
          { label: 'Степень защиты', value: 'IP66 / IP69K' },
          { label: 'Сервис', value: 'Авторизованный СЦ Interroll в Москве' },
        ],
      },
    ],
    filterAttrs: {
      componentType: 'Мотор-барабан',
      protection: 'IP66 / IP69K',
    },
    relatedIndustries: ['logistika-pochta', 'aeroporty'],
    applications: ['Магистральные конвейеры', 'Сортировочные терминалы'],
  },
  {
    id: 'interroll-rollers',
    slug: 'interroll-rollers',
    sku: 'Interroll Rollers',
    title: 'Конвейерные и приводные ролики Interroll',
    categorySlug: 'roliki-motor-barabany',
    subcategorySlug: 'konveyernye-roliki',
    brand: 'Interroll',
    shortDescription: 'Ролики для рольгангов, интроскопов и кассовых боксов с низким уровнем шума.',
    description:
      'Широкая номенклатура приводных и неприводных роликов Interroll для логистики, ритейла и досмотровых комплексов.',
    image: '/images/products/interroll-rollers.jpg',
    priceMode: 'quote',
    priceNote: 'Подбор и расчёт партии по длине и типу оси',
    keySpecs: [
      { label: 'Тип', value: 'Приводные и гравитационные' },
      { label: 'Назначение', value: 'Рольганги / интроскопы' },
      { label: 'Бренд', value: 'Interroll' },
    ],
    specs: [
      {
        group: 'Основные направления',
        items: [
          { label: 'Исполнения', value: 'Приводные, конвейерные, для интроскопов, для кассовых боксов' },
          { label: 'Производитель', value: 'Interroll' },
        ],
      },
    ],
    filterAttrs: {
      componentType: 'Ролики',
      protection: 'Промышленное исполнение',
    },
    relatedIndustries: ['logistika-pochta', 'aeroporty'],
    applications: ['Роликовые конвейеры', 'Досмотровое оборудование', 'Кассовые узлы'],
  },
  {
    id: 'chain-rs05b-1',
    slug: 'chain-rs05b-1',
    sku: 'RS05B-1',
    title: 'Однорядная роликовая цепь RS05B-1 (BS)',
    categorySlug: 'privodnye-rolikovye-tsepi',
    subcategorySlug: 'tsepi-standarta-bs',
    brand: 'TSUBAKI',
    shortDescription: 'Приводная роликовая цепь стандарта BS от Tsubaki, шаг 8,00 мм (5/16").',
    description:
      'Прецизионная однорядная роликовая цепь RS05B-1 стандарта BS (ISO) производства Tsubaki для компактных приводных узлов с высокой цикличностью.',
    image: '/images/products/chain-rs05b-1.jpg',
    priceMode: 'quote',
    priceNote: 'Цена и наличие по количеству метров / звеньев',
    keySpecs: [
      { label: 'Стандарт', value: 'BS (однорядная)' },
      { label: 'Шаг', value: '8,00 мм (5/16")' },
      { label: 'Бренд', value: 'TSUBAKI' },
    ],
    specs: [
      {
        group: 'Основные характеристики',
        items: [
          { label: 'Обозначение', value: 'RS05B-1' },
          { label: 'Стандарт', value: 'BS (однорядная)' },
          { label: 'Шаг цепи', value: '8,00 мм (5/16")' },
          { label: 'Торговая марка', value: 'TSUBAKI' },
        ],
      },
    ],
    filterAttrs: {
      standard: 'BS',
      brand: 'TSUBAKI',
    },
    relatedIndustries: ['proizvodstvo-avtomobiley', 'logistika-pochta'],
    applications: ['Компактные цепные передачи', 'Упаковочные автоматы'],
  },
  {
    id: 'chain-06b-1',
    slug: 'chain-06b-1',
    sku: '06B-1',
    title: 'Однорядная роликовая цепь 06B-1 (BS)',
    categorySlug: 'privodnye-rolikovye-tsepi',
    subcategorySlug: 'tsepi-standarta-bs',
    brand: 'SEDIS',
    shortDescription: 'Европейская однорядная цепь стандарта BS (SEDIS), шаг 9,525 мм (3/8").',
    description:
      'Промышленная приводная цепь 06B-1 от SEDIS, изготовленная по европейскому стандарту BS. Поставляется отрезками и бухтами с соединительными и переходными звеньями.',
    image: '/images/products/chain-06b-1.png',
    priceMode: 'quote',
    priceNote: 'Расчёт стоимости партии по запросу',
    keySpecs: [
      { label: 'Стандарт', value: 'BS (однорядная)' },
      { label: 'Шаг', value: '9,525 мм (3/8")' },
      { label: 'Бренд', value: 'SEDIS' },
    ],
    specs: [
      {
        group: 'Основные характеристики',
        items: [
          { label: 'Обозначение', value: '06B-1' },
          { label: 'Стандарт', value: 'BS (однорядная)' },
          { label: 'Шаг цепи', value: '9,525 мм (3/8")' },
          { label: 'Торговая марка', value: 'SEDIS' },
        ],
      },
    ],
    filterAttrs: {
      standard: 'BS',
      brand: 'SEDIS',
    },
    relatedIndustries: ['lesnaya-i-derevoobrabatyvayushchaya', 'logistika-pochta', 'pishchevaya-promyshlennost'],
    applications: ['Приводы конвейеров', 'Станки и упаковочные машины'],
  },
  {
    id: 'chain-08b-1',
    slug: 'chain-08b-1',
    sku: '08B-1',
    title: 'Однорядная роликовая цепь 08B-1 (BS)',
    categorySlug: 'privodnye-rolikovye-tsepi',
    subcategorySlug: 'tsepi-standarta-bs',
    brand: 'SEDIS',
    shortDescription: 'Востребованная приводная цепь BS (SEDIS) с шагом 12,70 мм (1/2").',
    description:
      'Однорядная роликовая цепь 08B-1 — один из самых распространённых типоразмеров в промышленных приводах и транспортёрном оборудовании.',
    image: '/images/products/chain-08b-1.png',
    priceMode: 'quote',
    priceNote: 'Расчёт стоимости и сроков поставки',
    featured: true,
    keySpecs: [
      { label: 'Стандарт', value: 'BS (однорядная)' },
      { label: 'Шаг', value: '12,70 мм (1/2")' },
      { label: 'Бренд', value: 'SEDIS' },
    ],
    specs: [
      {
        group: 'Основные характеристики',
        items: [
          { label: 'Обозначение', value: '08B-1' },
          { label: 'Стандарт', value: 'BS (однорядная)' },
          { label: 'Шаг цепи', value: '12,70 мм (1/2")' },
          { label: 'Торговая марка', value: 'SEDIS' },
        ],
      },
    ],
    filterAttrs: {
      standard: 'BS',
      brand: 'SEDIS',
    },
    relatedIndustries: ['lesnaya-i-derevoobrabatyvayushchaya', 'logistika-pochta', 'proizvodstvo-avtomobiley'],
    applications: ['Конвейерные приводы', 'Станкостроение', 'Сельхоз- и пищевое оборудование'],
  },
  {
    id: 'chain-lambda-ansi',
    slug: 'chain-lambda-ansi',
    sku: 'Lambda® ANSI',
    title: 'Роликовая цепь серии Lambda® (ANSI)',
    categorySlug: 'privodnye-rolikovye-tsepi',
    subcategorySlug: 'rolikovye-tsepi-lambda',
    brand: 'TSUBAKI',
    shortDescription: 'Самосмазывающаяся роликовая цепь Tsubaki стандарта ANSI для необслуживаемых узлов.',
    description:
      'Цепи серии Lambda® оснащены спечёнными втулками со специальной пропиткой смазкой, что позволяет работать без внешнего смазывания и исключать загрязнение продукции.',
    image: '/images/products/chain-lambda-ansi.png',
    priceMode: 'quote',
    priceNote: 'Подбор типоразмера и расчёт по запросу',
    keySpecs: [
      { label: 'Стандарт', value: 'ANSI' },
      { label: 'Особенность', value: 'Самосмазывающаяся' },
      { label: 'Бренд', value: 'TSUBAKI' },
    ],
    specs: [
      {
        group: 'Основные характеристики',
        items: [
          { label: 'Серия', value: 'Lambda®' },
          { label: 'Стандарт', value: 'ANSI' },
          { label: 'Смазка', value: 'Встроенная (необслуживаемая)' },
          { label: 'Торговая марка', value: 'TSUBAKI' },
        ],
      },
    ],
    filterAttrs: {
      standard: 'ANSI',
      brand: 'TSUBAKI',
    },
    relatedIndustries: ['pishchevaya-promyshlennost', 'proizvodstvo-bumagi-i-poligrafiya', 'logistika-pochta'],
    applications: ['Пищевые и упаковочные машины', 'Чистые производственные помещения'],
  },
  {
    id: 'alligator-ready-set',
    slug: 'alligator-ready-set',
    sku: 'RS 62 / RS 125 / RS 187',
    title: 'Система скобового крепления Alligator Ready Set',
    categorySlug: 'zamki-dlya-lent',
    subcategorySlug: 'alligator-ready-set',
    brand: 'Alligator',
    shortDescription: 'Механические скобовые замки RS 62, RS 125, RS 187 из стали NC и нержавеющей стали NCS.',
    description:
      'Система Alligator Ready Set ускоряет монтаж за счёт предварительно вставленных скоб в соединительной пластине. Подбирается по прочности ленты, её толщине и минимальному диаметру барабана. Доступен официальный каталог в PDF.',
    image: '/images/products/alligator-ready-set.jpg',
    priceMode: 'quote',
    priceNote: 'Подбор типоразмера по ширине и толщине ленты',
    featured: true,
    keySpecs: [
      { label: 'Типоразмеры', value: 'RS 62 / 125 / 187' },
      { label: 'Материалы', value: 'Сталь NC / нерж. NCS' },
      { label: 'Тип', value: 'Скобовой замок' },
    ],
    specs: [
      {
        group: 'Модельный ряд и материалы',
        items: [
          { label: 'Типоразмеры соединения', value: 'RS 62, RS 125, RS 187' },
          { label: 'Исполнение NC', value: 'Углеродистая сталь' },
          { label: 'Исполнение NCS', value: 'Нержавеющая сталь (для влажных и пищевых сред)' },
          { label: 'Параметры подбора', value: 'Прочность ленты (Н/мм), толщина (мм), мин. Ø барабана (мм)' },
        ],
      },
    ],
    filterAttrs: {
      brand: 'Alligator',
      jointType: 'Скобовое',
    },
    documents: [
      {
        title: 'Каталог «Облегчённые системы креплений Alligator»',
        format: 'PDF',
        url: 'https://www.rusconbelt.ru/upload/medialibrary/%D0%94%D0%BE%D0%BA%D1%83%D0%BC%D0%B5%D0%BD%D1%82%D1%8B//X2141_LDapp_RU0309[1].pdf',
        external: true,
      },
    ],
    relatedIndustries: ['logistika-pochta', 'lesnaya-i-derevoobrabatyvayushchaya', 'aeroporty', 'pishchevaya-promyshlennost'],
    applications: ['Быстрая стыковка лент на месте', 'Аварийный ремонт без вулканизации'],
  },
  {
    id: 'flexco-rivet-hinged',
    slug: 'flexco-rivet-hinged',
    sku: 'Flexco Rivet Hinged',
    title: 'Шарнирное заклёпочное соединение Flexco',
    categorySlug: 'zamki-dlya-lent',
    subcategorySlug: 'flexco-rivet-hinged',
    brand: 'Flexco',
    shortDescription: 'Высокопрочные шарнирные заклёпочные замки Flexco для интенсивных нагрузок.',
    description:
      'Шарнирные заклёпочные соединения Flexco обеспечивают надёжное сцепление с кордом ленты, устойчивы к циклическим нагрузкам и упрощают демонтаж ленты путём извлечения соединительного стержня.',
    image: '/images/products/flexco-rivet-hinged.jpg',
    priceMode: 'quote',
    priceNote: 'Расчёт комплекта по ширине ленты и толщине',
    keySpecs: [
      { label: 'Тип', value: 'Шарнирное заклёпочное' },
      { label: 'Бренд', value: 'Flexco' },
      { label: 'Стойкость', value: 'Ударные нагрузки' },
    ],
    specs: [
      {
        group: 'Общие характеристики',
        items: [
          { label: 'Производитель', value: 'Flexco' },
          { label: 'Конструкция', value: 'Шарнирная, заклёпочная' },
          { label: 'Применение', value: 'Тяжёлые и средненагруженные ленты' },
        ],
      },
    ],
    filterAttrs: {
      brand: 'Flexco',
      jointType: 'Шарнирное заклёпочное',
    },
    relatedIndustries: ['lesnaya-i-derevoobrabatyvayushchaya', 'logistika-pochta', 'aeroporty'],
    applications: ['Деревообрабатывающие линии', 'Высоконагруженные транспортёры'],
  },
  {
    id: 'ptfe-belt',
    slug: 'ptfe-belt',
    sku: 'PTFE Belt / Mesh',
    title: 'Тефлоновая конвейерная лента и сетка PTFE',
    categorySlug: 'teflonovye-lenty-ptfe',
    subcategorySlug: 'teflonovye-lenty',
    brand: 'Русконбельт',
    shortDescription: 'Термостойкие антипригарные полотна и сетки с покрытием PTFE.',
    description:
      'Тефлоновые ленты и сетки для сушильных камер, термоусадочных туннелей, пищевых печей и упаковочных машин. Подбираем тип соединения под температуру и диаметр валов.',
    image: '/images/products/ptfe-belt.png',
    priceMode: 'quote',
    priceNote: 'Изготовление по ширине, длине и типу соединения',
    keySpecs: [
      { label: 'Покрытие', value: 'PTFE (тефлон)' },
      { label: 'Свойства', value: 'Термостойкое, антипригарное' },
      { label: 'Форматы', value: 'Лента / сетка / скотч' },
    ],
    specs: [
      {
        group: 'Исполнения',
        items: [
          { label: 'Типы полотна', value: 'Закрытая лента, открытая сетка, самоклеящийся материал' },
          { label: 'Соединения', value: 'Подбираются под рабочую температуру и нагрузку' },
        ],
      },
    ],
    filterAttrs: {},
    relatedIndustries: ['pishchevaya-promyshlennost', 'proizvodstvo-bumagi-i-poligrafiya'],
    applications: ['Термоусадочные и сушильные туннели', 'Хлебопекарное и пищевое производство'],
  },
  {
    id: 'metal-mesh-fm-bsc',
    slug: 'metal-mesh-fm-bsc',
    sku: 'FM-BSC',
    title: 'Металлическая сетчатая лента FM-BSC',
    categorySlug: 'metallicheskaya-setka',
    subcategorySlug: 'fm-bsc',
    brand: 'Fondmetali',
    shortDescription: 'Металлическая транспортёрная сетка для высокотемпературных и моечных процессов.',
    description:
      'Сетчатые ленты серий FM-BSC, NASTRO TIPO FM-TN и FM-BS для печей, линий охлаждения, заморозки и транспортировки горячих заготовок.',
    image: '/images/products/metal-mesh-fm-bsc.jpg',
    priceMode: 'quote',
    priceNote: 'Изготовление под габариты и нагрузку конвейера',
    keySpecs: [
      { label: 'Серии', value: 'FM-BSC / FM-TN / FM-BS' },
      { label: 'Тип', value: 'Металлическая сетка' },
      { label: 'Среда', value: 'Печи / мойка / заморозка' },
    ],
    specs: [
      {
        group: 'Конструктивные особенности',
        items: [
          { label: 'Серия', value: 'FM-BSC (также FM-TN, FM-BS)' },
          { label: 'Области применения', value: 'Термическая обработка, промывка, охлаждение' },
        ],
      },
    ],
    filterAttrs: {},
    relatedIndustries: ['pishchevaya-promyshlennost', 'proizvodstvo-avtomobiley'],
    applications: ['Туннельные печи', 'Линии шоковой заморозки', 'Моечные секции'],
  },
  {
    id: 'rapplon-classic',
    slug: 'rapplon-classic',
    sku: 'RAPPLON® Classic',
    title: 'Плоский ремень RAPPLON® с полиамидным сердечником',
    categorySlug: 'ploskie-remni',
    subcategorySlug: 'rapplon-classic-belt',
    brand: 'Ammeraal Beltech',
    shortDescription: 'Высокоскоростной плоский ремень Classic belt для полиграфии и сортировки.',
    description:
      'Плоские приводные и тангенциальные ремни RAPPLON® Classic belt с высокопрочным полиамидным тяговым слоем для стабильной работы на высоких скоростях.',
    image: '/images/products/rapplon-classic.jpg',
    priceMode: 'quote',
    priceNote: 'Расчёт стоимости по ширине и длине',
    keySpecs: [
      { label: 'Сердечник', value: 'Полиамид' },
      { label: 'Серия', value: 'RAPPLON® Classic' },
      { label: 'Тип', value: 'Плоский приводной' },
    ],
    specs: [
      {
        group: 'Параметры',
        items: [
          { label: 'Линейка', value: 'RAPPLON® Classic belt' },
          { label: 'Тяговый слой', value: 'Полиамидный сердечник' },
        ],
      },
    ],
    filterAttrs: {},
    relatedIndustries: ['proizvodstvo-bumagi-i-poligrafiya', 'logistika-pochta', 'lesnaya-i-derevoobrabatyvayushchaya'],
    applications: ['Полиграфические и фальцевальные машины', 'Почтовая сортировка'],
  },
  {
    id: 'pu-round-belt',
    slug: 'pu-round-belt',
    sku: 'Behabelt PU',
    title: 'Круглые и клиновые полиуретановые ремни',
    categorySlug: 'kruglye-i-klinovye-pu-remni',
    subcategorySlug: 'kruglye-pu-remni',
    brand: 'Behabelt',
    shortDescription: 'Свариваемые круглые и профильные ПУ ремни с покрытиями и без.',
    description:
      'Полиуретановые и полиэстеровые ремни круглого, клинового и сложного сечения для лёгких и средних транспортных задач. Удобны для быстрой стыковки методом сварки.',
    image: '/images/products/pu-round-belt.jpg',
    priceMode: 'quote',
    priceNote: 'Поставка бухтами и готовыми кольцами',
    keySpecs: [
      { label: 'Материал', value: 'Полиуретан / полиэстер' },
      { label: 'Сечения', value: 'Круглое / клиновое' },
      { label: 'Бренд', value: 'Behabelt' },
    ],
    specs: [
      {
        group: 'Параметры',
        items: [
          { label: 'Торговая марка', value: 'Behabelt' },
          { label: 'Сечение', value: 'Круглое, клиновое, сложное с покрытием' },
        ],
      },
    ],
    filterAttrs: {},
    relatedIndustries: ['pishchevaya-promyshlennost', 'logistika-pochta', 'proizvodstvo-bumagi-i-poligrafiya'],
    applications: ['Рольганговые приводы', 'Транспортировка профилей и тары'],
  },
  {
    id: 'belt-conveyor-custom',
    slug: 'belt-conveyor-custom',
    sku: 'Конвейер под ТЗ',
    title: 'Ленточный конвейер под заказ',
    categorySlug: 'konveyernye-sistemy',
    subcategorySlug: 'lentochnye-konveyery',
    brand: 'Русконбельт',
    shortDescription: 'Проектирование и изготовление конвейерных систем любой сложности в Москве.',
    description:
      'Производим прямые, наклонные, поворотные ленточные и модульные конвейеры, рольганги, пластинчатые транспортёры и системы возврата лотков под техническое задание предприятия.',
    image: '/images/products/belt-conveyor-custom.jpg',
    priceMode: 'quote',
    priceNote: 'Индивидуальный инженерный расчёт по ТЗ',
    keySpecs: [
      { label: 'Производство', value: 'Москва, с 1996 г.' },
      { label: 'Типы', value: 'Ленточные / роликовые' },
      { label: 'Монтаж', value: 'По всей России' },
    ],
    specs: [
      {
        group: 'Возможности производства',
        items: [
          { label: 'Изготовление', value: 'Под индивидуальное техническое задание' },
          { label: 'Сопровождение', value: 'Комплектация лентами и приводами, шеф-монтаж и наладка' },
        ],
      },
    ],
    filterAttrs: {},
    relatedIndustries: ['pishchevaya-promyshlennost', 'logistika-pochta', 'aeroporty', 'proizvodstvo-avtomobiley'],
    applications: ['Комплексная автоматизация участков', 'Интеграция в действующие линии'],
  },
  {
    id: 'special-coated-belt',
    slug: 'special-coated-belt',
    sku: 'Special Coated',
    title: 'Специальные и инженерные ремни с покрытиями',
    categorySlug: 'spetsialnye-remni',
    brand: 'Русконбельт',
    shortDescription: 'Ремни с индивидуальными покрытиями, шлифовкой, пазами и перфорацией.',
    description:
      'Изготовление специальных и инженерных ремней на заказ: нанесение фрикционных и износостойких покрытий, перфорация по эскизу заказчика, приварка перегородок и направляющих.',
    image: '/images/products/special-coated-belt.jpg',
    priceMode: 'quote',
    priceNote: 'Расчёт по эскизу или образцу',
    keySpecs: [
      { label: 'Обработка', value: 'Шлифовка / перфорация' },
      { label: 'Покрытия', value: 'ПВХ / ПУ / резина / силикон' },
      { label: 'Срок', value: 'Под заказ в Москве' },
    ],
    specs: [
      {
        group: 'Технологические операции',
        items: [
          { label: 'Механическая обработка', value: 'Шлифовка, перфорация по эскизу' },
          { label: 'Наплавка / приварка', value: 'Покрытия, перегородки, направляющие' },
        ],
      },
    ],
    filterAttrs: {},
    relatedIndustries: ['proizvodstvo-bumagi-i-poligrafiya', 'proizvodstvo-avtomobiley', 'tabachnaya-promyshlennost'],
    applications: ['Протяжные механизмы', 'Фальцевально-склеивающее оборудование'],
  },
  {
    id: 'engineering-belt-custom',
    slug: 'engineering-belt-custom',
    sku: 'Engineering Belt',
    title: 'Инженерный ремень по спецификации',
    categorySlug: 'inzhenernye-remni',
    brand: 'Русконбельт',
    shortDescription: 'Точное изготовление синхронных и протяжных ремней под нестандартные узлы.',
    description:
      'Производство инженерных ремней для высокоскоростного и прецизионного промышленного оборудования с контролем геометрии и гарантией качества.',
    image: '/images/products/engineering-belt-custom.jpg',
    priceMode: 'quote',
    priceNote: 'Расчёт по чертежу или спецификации',
    keySpecs: [
      { label: 'Формат', value: 'По спецификации заказчика' },
      { label: 'Контроль', value: 'Гарантия качества' },
    ],
    specs: [
      {
        group: 'Параметры',
        items: [
          { label: 'Изготовление', value: 'Полный цикл в цехе ООО «Русконбельт»' },
          { label: 'Гарантия', value: 'Обязательная гарантия на выполненные работы' },
        ],
      },
    ],
    filterAttrs: {},
    relatedIndustries: ['proizvodstvo-avtomobiley', 'proizvodstvo-bumagi-i-poligrafiya'],
    applications: ['Высокоточные подающие узлы', 'Замена оригинальных комплектующих'],
  },
  {
    id: 'plastic-guide-uhmw',
    slug: 'plastic-guide-uhmw',
    sku: 'Guide Profile',
    title: 'Пластиковые направляющие для конвейеров и цепей',
    categorySlug: 'plastikovye-napravlyayushchie',
    subcategorySlug: 'dlya-konveyerov',
    brand: 'Murtfeldt',
    shortDescription: 'Износостойкие профили скольжения для пластинчатых, круглозвенных и роликовых цепей.',
    description:
      'Направляющие из конструкционного пластика снижают коэффициент трения, износ цепей и уровень шума конвейерных линий.',
    image: '/images/products/plastic-guide-uhmw.jpg',
    priceMode: 'quote',
    priceNote: 'Поставка хлыстами и по чертежу',
    keySpecs: [
      { label: 'Применение', value: 'Конвейеры и цепи' },
      { label: 'Бренд', value: 'Murtfeldt' },
    ],
    specs: [
      {
        group: 'Разновидности',
        items: [
          { label: 'Типы направляющих', value: 'Для конвейеров, круглозвенных, пластинчатых и роликовых цепей' },
        ],
      },
    ],
    filterAttrs: {},
    relatedIndustries: ['logistika-pochta', 'pishchevaya-promyshlennost', 'lesnaya-i-derevoobrabatyvayushchaya'],
    applications: ['Поддержка и центрирование цепей', 'Снижение трения на направляющих'],
  },
  {
    id: 'vulcanizing-press',
    slug: 'vulcanizing-press',
    sku: 'Press / Tools',
    title: 'Оборудование для сварки лент и установки замков',
    categorySlug: 'oborudovanie',
    subcategorySlug: 'dlya-svarki-lent',
    brand: 'Русконбельт',
    shortDescription: 'Вулканизационные прессы, инструменты для сварки ПУ ремней и монтажа замков.',
    description:
      'Подбор и поставка оборудования для самостоятельной стыковки конвейерных лент, круглых и клиновых полиуретановых ремней, а также установки механических соединителей Flexco и Alligator.',
    image: '/images/products/vulcanizing-press.jpg',
    priceMode: 'quote',
    priceNote: 'Комплектация и цена по запросу',
    keySpecs: [
      { label: 'Назначение', value: 'Сварка и ремонт лент' },
      { label: 'Типы', value: 'Прессы / аппликаторы' },
    ],
    specs: [
      {
        group: 'Категории оборудования',
        items: [
          { label: 'Направления', value: 'Сварка ПВХ/ПУ лент, круглых и V-образных ремней, плоских ремней, монтаж замков' },
        ],
      },
    ],
    filterAttrs: {},
    relatedIndustries: ['lesnaya-i-derevoobrabatyvayushchaya', 'logistika-pochta', 'pishchevaya-promyshlennost'],
    applications: ['Службы главного механика', 'Сервисные мастерские предприятий'],
  },
  {
    id: 'conveyor-roller-smooth',
    slug: 'conveyor-roller-smooth',
    sku: 'Roller Industrial',
    title: 'Транспортёрный ролик гладкий / ударный',
    categorySlug: 'transporternye-roliki',
    subcategorySlug: 'gladkie',
    brand: 'Русконбельт',
    shortDescription: 'Промышленные ролики: гладкие, ударные кольцевые, дисковые и с покрытием.',
    description:
      'Комплектация ленточных конвейеров транспортёрными роликами под требуемую ширину ленты, диаметр обечайки и нагрузку.',
    image: '/images/products/conveyor-roller-smooth.png',
    priceMode: 'quote',
    priceNote: 'Подбор и расчёт партии по чертежу или размерам',
    keySpecs: [
      { label: 'Типы', value: 'Гладкие / ударные / дисковые' },
      { label: 'Опция', value: 'Покрытие резина / ПУ' },
    ],
    specs: [
      {
        group: 'Исполнения',
        items: [
          { label: 'Модификации', value: 'Гладкие, ударные кольцевые, дисковые, с распорными втулками, с покрытием, направляющие' },
        ],
      },
    ],
    filterAttrs: {},
    relatedIndustries: ['logistika-pochta', 'lesnaya-i-derevoobrabatyvayushchaya', 'aeroporty'],
    applications: ['Ленточные транспортёры', 'Зоны загрузки и пересыпки'],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return PRODUCTS.filter((p) => p.categorySlug === categorySlug);
}

export function getProductsBySubcategory(categorySlug: string, subcategorySlug: string): Product[] {
  return PRODUCTS.filter((p) => p.categorySlug === categorySlug && p.subcategorySlug === subcategorySlug);
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.featured);
}
