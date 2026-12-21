export interface Subcategory {
  slug: string;
  title: string;
  description: string;
}

export interface CategoryFilterDef {
  key: string;
  label: string;
  options: string[];
}

export interface Category {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  shortDescription: string;
  description: string;
  image: string;
  group: 'belts' | 'drives' | 'components' | 'systems';
  subcategories: Subcategory[];
  filterableFields: CategoryFilterDef[];
  highlights: string[];
}

export const CATEGORIES: Category[] = [
  {
    id: 'gomogennye-lenty',
    slug: 'gomogennye-lenty',
    number: '01',
    title: 'Гомогенные ленты',
    shortTitle: 'Гомогенные ленты',
    shortDescription: 'Монолитные ТПУ ленты REOclean DB с принудительным приводом и арамидным кордом.',
    description:
      'Гомогенные транспортёрные ленты нового поколения из полиэфирного ТПУ без открытых тканевых слоёв. Обеспечивают высокий уровень гигиены в мясо-, птице- и рыбопереработке, устойчивы к гидролизу и работе при температурах от −40 °C до +100 °C.',
    image: '/images/products/soliflex-pro.jpg',
    group: 'belts',
    subcategories: [
      {
        slug: 'reoclean-db',
        title: 'Линейка REOclean DB',
        description: 'Тёмно-синий компаунд ТПУ с зубьями зацепления и не лохматящимся арамидным кордом.',
      },
    ],
    filterableFields: [],
    highlights: ['Допуски FDA, EC 10/2011, USDA', 'Рабочий диапазон −40…+100 °C', 'Антимикробные и антигидролизные свойства'],
  },
  {
    id: 'konveyernye-lenty',
    slug: 'konveyernye-lenty',
    number: '02',
    title: 'Транспортёрные и конвейерные ленты',
    shortTitle: 'Конвейерные ленты',
    shortDescription: 'ПВХ, полиуретановые, поворотные, с гофробортом, Soliflex Pro, Zip Link и ленты для аэропортов.',
    description:
      'Полный ассортимент синтетических, полимерных и резинотканевых конвейерных лент для пищевой, упаковочной, логистической, деревообрабатывающей промышленности и аэропортов. Изготавливаем ленты в размер с приваркой направляющих, гофробортов и перегородок.',
    image: '/images/products/flexam-pvc-industrial.jpg',
    group: 'belts',
    subcategories: [
      { slug: 'konveyernaya-lenta-pvc', title: 'Конвейерная лента ПВХ', description: 'Пищевой и непищевой ПВХ (Flexam) с высокой стойкостью к жирам и кислотам.' },
      { slug: 'poliuretanovaya-konveyernaya-lenta-pu', title: 'Полиуретановая конвейерная лента (ПУ)', description: 'Покрытия Ropanyl (TPU), Ropanol (PUR), Ropan, Ultranyl и Ropanex.' },
      { slug: 'konveyernye-lenty-s-gofrobortom', title: 'Конвейерные ленты с гофробортом', description: 'Ленты для наклонной и вертикальной транспортировки сыпучих и штучных грузов.' },
      { slug: 'sinteticheskie-konveiernie-lenti', title: 'Синтетические конвейерные ленты', description: 'Многослойные ленты для широкого спектра промышленных задач.' },
      { slug: 'krugovye-konveyernye-lenty', title: 'Поворотные конвейерные ленты', description: 'Радиусные ленты с точным раскроем и усиленной внешней кромкой.' },
      { slug: 'tselnotkannye-lenty', title: 'Цельнотканые конвейерные ленты', description: 'Бесшовные ленты для тяжёлых и специальных режимов эксплуатации.' },
      { slug: 'elastomernye-lenty', title: 'Эластомерные ленты', description: 'С повышенным сцеплением и износостойкостью рабочей поверхности.' },
      { slug: 'ziplink', title: 'Конвейерные ленты Zip Link', description: 'Быстросъёмные ленты для ускоренной замены без вулканизационного пресса.' },
      { slug: 'soliflex-pro', title: 'Конвейерные ленты Soliflex Pro', description: 'Бескордовые гигиенические ленты с положительным приводом.' },
      { slug: 'setchatye-ultrascreen', title: 'Сетчатые ленты UltraScreen', description: 'Для промывки, охлаждения и обезвоживания продукции.' },
      { slug: 'ultrasync', title: 'Конвейерные ленты Ultrasync', description: 'Синхронная транспортировка и точное позиционирование грузов.' },
      { slug: 'rezinotkanevye-lenty', title: 'Резиновые конвейерные ленты', description: 'Для абразивных, тяжёлых и строительных материалов.' },
      { slug: 'profilya-lent', title: 'Профили лент', description: 'Направляющие клинья, перегородки и захваты для дооснащения лент.' },
      { slug: 'dlya-aeroportov', title: 'Конвейерные ленты для аэропортов', description: 'Негорючие багажные ленты, соответствующие директиве ATEX.' },
      { slug: 'tkanevaya-lenta', title: 'Тканевая конвейерная лента', description: 'Фетровые и хлопчатобумажные ленты для хлебопекарных линий.' },
    ],
    filterableFields: [
      { key: 'material', label: 'Материал покрытия', options: ['ПВХ', 'Полиуретан (TPU/PUR)', 'ТПУ гомогенный', 'Синтетический текстиль'] },
      { key: 'application', label: 'Исполнение', options: ['Пищевое', 'Общепромышленное', 'Аэропорты / ATEX', 'Быстрая замена'] },
    ],
    highlights: ['Сварка на прессах 100–4000 мм', 'Приварка гофробортов и направляющих', 'Пищевые и антистатические серии'],
  },
  {
    id: 'modulnye-lenty',
    slug: 'modulnye-lenty',
    number: '03',
    title: 'Модульные ленты и цепи',
    shortTitle: 'Модульные ленты',
    shortDescription: 'Прямолинейные и поворотные пластиковые ленты uni (Unichains) и модульные цепи.',
    description:
      'Прямолинейные и поворотные модульные ленты из материалов POM, PP и PE с различными поверхностями (закрытые, открытые, перфорированные). Предназначены для пищевых производств, линий розлива, упаковки и логистических систем.',
    image: '/images/products/uni-cnb-straight.png',
    group: 'belts',
    subcategories: [
      { slug: 'modulnye-lenty-uni-pryamolineynye', title: 'Прямолинейные модульные ленты uni', description: 'Серии uni ACB, uni CNB, uni CPB, uni CSB, uni ECB и другие.' },
      { slug: 'modulnye-lenty-uni-povorotnye', title: 'Поворотные модульные ленты uni', description: 'Серии uni BLB и радиусные решения для сложных трасс.' },
      { slug: 'modulnye-tsepi', title: 'Модульные цепи', description: 'Пластинчатые и модульные цепи для линий розлива и упаковки.' },
    ],
    filterableFields: [
      { key: 'motion', label: 'Траектория', options: ['Прямолинейная', 'Поворотная'] },
      { key: 'surface', label: 'Поверхность', options: ['Закрытая (Closed)', 'Открытая (Open)'] },
      { key: 'brand', label: 'Торговая марка', options: ['Unichains'] },
    ],
    highlights: ['35+ серий модульных лент uni', 'Технические даташиты в PDF', 'Подбор пинов и замков под задачу'],
  },
  {
    id: 'privodnye-remni',
    slug: 'privodnye-remni',
    number: '04',
    title: 'Приводные ремни',
    shortTitle: 'Приводные ремни',
    shortDescription: 'Зубчатые HTD/STD, клиновые, поликлиновые, вариаторные, Synchroflex и Synchrochain.',
    description:
      'Резиновые и полиуретановые приводные ремни Continental / ContiTech для промышленного оборудования: от высокоточных синхронных передач до высокомоментных тяжёлых приводов.',
    image: '/images/products/synchroflex-pu.jpg',
    group: 'drives',
    subcategories: [
      { slug: 'klinovye-remni', title: 'Клиновые ремни', description: 'Классические, узкие и с фасонным зубом.' },
      { slug: 'poliklinovye-remni', title: 'Поликлиновые ремни PJ, PL, PM, PK', description: 'Компактные высокоскоростные передачи.' },
      { slug: 'variatornye-remni', title: 'Вариаторные ремни', description: 'Для бесступенчатого регулирования скорости.' },
      { slug: 'zubchatye-remni', title: 'Зубчатые ремни (HTD, STD, дюймовые)', description: 'Метрические HTD 3M/5M/8M/14M, STD S8M, дюймовые MXL/XL/L/H/XH.' },
      { slug: 'synchroflex', title: 'Зубчатые ПУ ремни Synchroflex', description: 'Полиуретановые синхронные ремни со стальным кордом.' },
      { slug: 'synchrochain', title: 'Зубчатые ПУ ремни Synchrochain', description: 'Для передачи предельных крутящих моментов и ударных нагрузок.' },
    ],
    filterableFields: [
      { key: 'beltType', label: 'Тип ремня', options: ['Зубчатый резиновый', 'Зубчатый полиуретановый', 'Клиновой'] },
      { key: 'material', label: 'Материал', options: ['Резина', 'Полиуретан'] },
      { key: 'brand', label: 'Бренд', options: ['Continental', 'CONTI-V SYNCHROBELT'] },
    ],
    highlights: ['Профили HTD 3M / 5M / 8M / 14M', 'Дюймовые и метрические стандарты', 'Оригинальная продукция Continental'],
  },
  {
    id: 'spetsialnye-remni',
    slug: 'spetsialnye-remni',
    number: '05',
    title: 'Специальные ремни',
    shortTitle: 'Специальные ремни',
    shortDescription: 'Ремни с индивидуальными покрытиями, механической обработкой и перфорацией.',
    description:
      'Изготовление специальных приводных и протяжных ремней для упаковочных, фальцевально-склеивающих, кабельных и деревообрабатывающих машин с приваркой захватов и фрикционных накладок.',
    image: '/images/products/special-coated-belt.jpg',
    group: 'drives',
    subcategories: [],
    filterableFields: [],
    highlights: ['Нанесение покрытий из ПУ, резины, силикона', 'Фрезеровка, шлифовка и перфорация по чертежу'],
  },
  {
    id: 'roliki-motor-barabany',
    slug: 'roliki-motor-barabany',
    number: '06',
    title: 'Ролики и мотор-барабаны Interroll',
    shortTitle: 'Мотор-барабаны Interroll',
    shortDescription: 'Энергоэффективные барабанные двигатели DM80–217i, ролики и авторизованный сервис.',
    description:
      'Поставка и сервисное обслуживание барабанных двигателей Interroll (КПД до 83 %, степень защиты IP66/IP69K), приводных и гравитационных роликов. ООО «Русконбельт» — эксклюзивный авторизованный сервисный центр Interroll.',
    image: '/images/products/interroll-dm113.jpg',
    group: 'components',
    subcategories: [
      { slug: 'motor-barabany', title: 'Мотор-барабаны', description: 'Серии DM80, 80S, 113S, DM113, DM138, DM165i, 217i.' },
      { slug: 'privodnye-roliki', title: 'Приводные ролики', description: 'Для логистических и сортировочных линий.' },
      { slug: 'konveyernye-roliki', title: 'Конвейерные ролики', description: 'Гравитационные и приводные серии Interroll.' },
      { slug: 'dlya-introskopov', title: 'Ролики для интроскопов', description: 'Комплектующие для досмотрового оборудования.' },
      { slug: 'dlya-kassovykh-boksov', title: 'Ролики для кассовых боксов', description: 'Компактные решения для ритейла.' },
      { slug: 'garant-servis', title: 'Гарантийный сервис Interroll', description: 'Авторизованный ремонт с оригинальными запчастями.' },
    ],
    filterableFields: [
      { key: 'componentType', label: 'Тип изделия', options: ['Мотор-барабан', 'Ролики'] },
      { key: 'protection', label: 'Степень защиты', options: ['IP66 / IP69K', 'Промышленное исполнение'] },
    ],
    highlights: ['КПД до 83 % и защита IP66/IP69K', 'Эксклюзивный сервис-центр Interroll', 'Оригинальные запчасти на складе'],
  },
  {
    id: 'teflonovye-lenty-ptfe',
    slug: 'teflonovye-lenty-ptfe',
    number: '07',
    title: 'Тефлоновые конвейерные ленты PTFE',
    shortTitle: 'Тефлоновые ленты PTFE',
    shortDescription: 'Термостойкие ленты, сетки и самоклеящиеся материалы PTFE для сушильных камер.',
    description:
      'Конвейерные ленты и сетки из стекловолокна и кевлара с тефлоновым покрытием PTFE. Применяются в термотуннелях, упаковочных машинах, сушильном и пищевом оборудовании.',
    image: '/images/products/ptfe-belt.png',
    group: 'belts',
    subcategories: [
      { slug: 'teflonovye-lenty', title: 'Тефлоновые ленты PTFE', description: 'Закрытая термостойкая поверхность с антипригарными свойствами.' },
      { slug: 'teflonovye-setki', title: 'Тефлоновые сетки PTFE', description: 'Сетчатая структура для ИК-, УФ- и горячевоздушной сушки.' },
      { slug: 'vidy-soedineniy', title: 'Виды соединений тефлоновых лент', description: 'Сварные внахлёст, шарнирные спиральные и металлические соединения.' },
      { slug: 'samokleyashchiysya-material', title: 'Самоклеящийся материал PTFE', description: 'Для защиты нагревательных элементов и направляющих.' },
    ],
    filterableFields: [],
    highlights: ['Антипригарное покрытие', 'Устойчивость к высоким температурам'],
  },
  {
    id: 'metallicheskaya-setka',
    slug: 'metallicheskaya-setka',
    number: '08',
    title: 'Металлические сетчатые ленты',
    shortTitle: 'Металлические сетки',
    shortDescription: 'Нержавеющие транспортёрные сетки серий FM-BSC, NASTRO TIPO FM-TN и FM-BS.',
    description:
      'Металлические транспортёрные сетчатые ленты для печей, линий шоковой заморозки, промывки, термической обработки и транспортировки горячих изделий.',
    image: '/images/products/metal-mesh-fm-bsc.jpg',
    group: 'belts',
    subcategories: [
      { slug: 'fm-bsc', title: 'Серия FM-BSC', description: 'Гладкоплетёные и усиленные конструкции сетки.' },
      { slug: 'nastro-tipo-fm-tn', title: 'Серия NASTRO TIPO FM-TN', description: 'Высокая прочность и стабильность полотна.' },
      { slug: 'fm-bs', title: 'Серия FM-BS', description: 'Универсальная сетка для термических и охлаждающих линий.' },
    ],
    filterableFields: [],
    highlights: ['Высокотемпературные процессы', 'Простота промывки и охлаждения продукта'],
  },
  {
    id: 'konveyernye-sistemy',
    slug: 'konveyernye-sistemy',
    number: '09',
    title: 'Конвейерные системы',
    shortTitle: 'Конвейерные системы',
    shortDescription: 'Проектирование и изготовление ленточных, роликовых, поворотных и модульных конвейеров.',
    description:
      'Изготовление конвейерного оборудования под техническое задание заказчика: от отдельных ленточных транспортёров и рольгангов до комплексных линий перемещения и систем возврата лотков.',
    image: '/images/products/belt-conveyor-custom.jpg',
    group: 'systems',
    subcategories: [
      { slug: 'lentochnye-konveyery', title: 'Ленточные конвейеры (транспортёры)', description: 'Прямые, наклонные и Z-образные конвейеры.' },
      { slug: 'rolikovye-konveyery', title: 'Роликовые конвейеры (рольганги)', description: 'Приводные и гравитационные линии.' },
      { slug: 'povorotnyy-lentochnyy-konveyer', title: 'Поворотные ленточные конвейеры', description: 'Компактные повороты на 90° и 180°.' },
      { slug: 'plastinchatye-konveyery', title: 'Пластинчатые конвейеры', description: 'Для бутылок, банок, коробов и тяжёлой тары.' },
      { slug: 'konveyer-s-modulnoy-lentoy', title: 'Конвейеры с модульной лентой', description: 'Для пищевой и упаковочной промышленности.' },
      { slug: 'spetsialnye-vidy-konveyerov', title: 'Специальные виды конвейеров', description: 'Индивидуальные инженерные разработки.' },
      { slug: 'sistemy-vozvrata-lotkov', title: 'Системы возврата лотков', description: 'Решения для аэропортов и досмотровых зон.' },
      { slug: 'komplektuyushchie', title: 'Комплектующие для конвейерных систем', description: 'Опоры, направляющие, борта, узлы натяжения.' },
    ],
    filterableFields: [],
    highlights: ['Производство под заказ в Москве', 'Пусконаладка и сервис по всей России'],
  },
  {
    id: 'inzhenernye-remni',
    slug: 'inzhenernye-remni',
    number: '10',
    title: 'Инженерные ремни',
    shortTitle: 'Инженерные ремни',
    shortDescription: 'Индивидуальные приводные и протяжные ремни с покрытиями и обработкой по чертежу.',
    description:
      'Инженерные ремни собственного изготовления с нанесением эластомерных, полиуретановых и губчатых покрытий, точным позиционированием кулачков и перегородок.',
    image: '/images/products/engineering-belt-custom.jpg',
    group: 'drives',
    subcategories: [],
    filterableFields: [],
    highlights: ['Точная обработка по спецификации', 'Широкий выбор фрикционных покрытий'],
  },
  {
    id: 'ploskie-remni',
    slug: 'ploskie-remni',
    number: '11',
    title: 'Плоские ремни',
    shortTitle: 'Плоские ремни',
    shortDescription: 'Высокоскоростные плоские ремни RAPPLON® с полиамидным сердечником (Classic belt).',
    description:
      'Плоские приводные и тангенциальные ремни RAPPLON® для полиграфии, почтово-сортировочных линий, текстильного и деревообрабатывающего оборудования.',
    image: '/images/products/rapplon-classic.jpg',
    group: 'drives',
    subcategories: [
      { slug: 'rapplon-classic-belt', title: 'Ремни RAPPLON® Classic belt', description: 'С высокопрочным сердечником из полиамида.' },
    ],
    filterableFields: [],
    highlights: ['Высокая скорость работы', 'Стабильный коэффициент трения'],
  },
  {
    id: 'kruglye-i-klinovye-pu-remni',
    slug: 'kruglye-i-klinovye-pu-remni',
    number: '12',
    title: 'Круглые и клиновые ПУ ремни',
    shortTitle: 'Круглые и клиновые ПУ',
    shortDescription: 'Свариваемые полиуретановые и полиэстеровые ремни Behabelt.',
    description:
      'Круглые, клиновые и профильные полиуретановые ремни, удобные для быстрой сварки в кольцо непосредственно на оборудовании.',
    image: '/images/products/pu-round-belt.jpg',
    group: 'drives',
    subcategories: [
      { slug: 'klinovye-pu-remni', title: 'Клиновые полиуретановые ремни', description: 'Сложного сечения, гладкие и с покрытием.' },
      { slug: 'kruglye-pu-remni', title: 'Круглые полиуретановые ремни', description: 'Диаметры для лёгких и средних транспортных задач.' },
    ],
    filterableFields: [],
    highlights: ['Простая стыковка на месте', 'Устойчивость к влаге и маслам'],
  },
  {
    id: 'privodnye-rolikovye-tsepi',
    slug: 'privodnye-rolikovye-tsepi',
    number: '13',
    title: 'Роликовые цепи и комплектующие',
    shortTitle: 'Приводные цепи',
    shortDescription: 'Цепи стандартов BS и ANSI, SEDIS, Tsubaki, Lambda®, тяговые пластинчатые цепи.',
    description:
      'Промышленные приводные роликовые цепи европейского (BS) и американского (ANSI) стандартов, самосмазывающиеся серии Lambda®, коррозионностойкие и тяжёлые цепи.',
    image: '/images/products/chain-rs05b-1.jpg',
    group: 'components',
    subcategories: [
      { slug: 'tsepi-standarta-bs', title: 'Цепи стандарта BS', description: 'Одно-, двух-, трёхрядные и с двойным шагом.' },
      { slug: 'tsepi-standarta-ansi', title: 'Цепи стандарта ANSI', description: 'Серии RS для промышленных и упаковочных машин.' },
      { slug: 'tsepi-tsubaki', title: 'Цепи Tsubaki', description: 'Японские прецизионные цепи с повышенным ресурсом.' },
      { slug: 'rolikovye-tsepi-lambda', title: 'Роликовые цепи серии Lambda®', description: 'Необслуживаемые цепи с пропитанными втулками.' },
      { slug: 'multiplastinchatye-tsepi', title: 'Тяговые пластинчатые цепи', description: 'Для подъёмно-транспортного оборудования.' },
      { slug: 'korroziynostoykie-tsepi', title: 'Цепи с высокой коррозийной стойкостью', description: 'Для влажных и агрессивных сред.' },
    ],
    filterableFields: [
      { key: 'standard', label: 'Стандарт', options: ['BS', 'ANSI'] },
      { key: 'brand', label: 'Бренд', options: ['SEDIS', 'TSUBAKI'] },
    ],
    highlights: ['Стандарты BS (ISO) и ANSI (RS)', 'Официальные поставки SEDIS и Tsubaki'],
  },
  {
    id: 'plastikovye-napravlyayushchie',
    slug: 'plastikovye-napravlyayushchie',
    number: '14',
    title: 'Пластиковые направляющие',
    shortTitle: 'Направляющие',
    shortDescription: 'Износостойкие профили и направляющие для конвейеров, пластинчатых и роликовых цепей.',
    description:
      'Профильные направляющие из сверхвысокомолекулярного полиэтилена для снижения трения, уровня шума и износа цепей и конвейерных лент.',
    image: '/images/products/plastic-guide-uhmw.jpg',
    group: 'components',
    subcategories: [
      { slug: 'dlya-konveyerov', title: 'Для конвейеров', description: 'Прямые и радиусные бортовые профили.' },
      { slug: 'dlya-kruglozvennykh-tsepey', title: 'Для круглозвенных цепей', description: 'Усиленные износостойкие каналы.' },
      { slug: 'dlya-plastinchatykh-konveyerov', title: 'Для пластинчатых конвейеров', description: 'Опоры скольжения и поворотные сегменты.' },
      { slug: 'dlya-rolikovykh-tsepey', title: 'Для роликовых цепей', description: 'Профили под стандарты BS и ANSI.' },
    ],
    filterableFields: [],
    highlights: ['Снижение трения и шума линии', 'Поставка в стандартных и специальных профилях'],
  },
  {
    id: 'zamki-dlya-lent',
    slug: 'zamki-dlya-lent',
    number: '15',
    title: 'Замки для соединения конвейерных лент',
    shortTitle: 'Замки и соединители',
    shortDescription: 'Механические соединители Flexco, Alligator Ready Set и проволочные замки Анкер.',
    description:
      'Надёжные механические соединители для быстрого ремонта и стыковки конвейерных лент без горячей вулканизации. В наличии исполнения из углеродистой и нержавеющей стали.',
    image: '/images/products/flexco-rivet-hinged.jpg',
    group: 'components',
    subcategories: [
      { slug: 'rivet-solid-plate', title: 'Неразъёмное заклёпочное соединение', description: 'Для высоконагруженных лент.' },
      { slug: 'flexco-rivet-hinged', title: 'Шарнирное заклёпочное соединение', description: 'Устойчивость к ударным и циклическим нагрузкам.' },
      { slug: 'bolt-solid-plate', title: 'Неразъёмное болтовое соединение', description: 'Усиленный стык для тяжёлых производств.' },
      { slug: 'bolt-hinged', title: 'Шарнирное болтовое соединение', description: 'Быстрая разборка для очистки или замены.' },
      { slug: 'anker-lacing', title: 'Проволочные замки Анкер', description: 'Для лёгких и средних лент.' },
      { slug: 'alligator-ready-set', title: 'Скобовое крепление Alligator Ready Set', description: 'Типоразмеры RS 62, RS 125, RS 187 (сталь NC и нерж. NCS).' },
    ],
    filterableFields: [
      { key: 'brand', label: 'Бренд', options: ['Alligator', 'Flexco'] },
      { key: 'jointType', label: 'Тип соединения', options: ['Скобовое', 'Шарнирное заклёпочное'] },
    ],
    highlights: ['Быстрый ремонт без простоев линии', 'Сталь NC и нержавеющая сталь NCS'],
  },
  {
    id: 'oborudovanie',
    slug: 'oborudovanie',
    number: '16',
    title: 'Оборудование для сварки и ремонта',
    shortTitle: 'Оборудование',
    shortDescription: 'Вулканизационные прессы, инструмент для сварки ПУ ремней и установки замков.',
    description:
      'Профессиональное оборудование для стыковки полимерных конвейерных лент, сварки круглых и клиновых полиуретановых ремней, а также монтажа механических соединителей.',
    image: '/images/products/vulcanizing-press.jpg',
    group: 'systems',
    subcategories: [
      { slug: 'dlya-svarki-lent', title: 'Для сварки конвейерных лент', description: 'Вулканизационные прессы и устройства резки.' },
      { slug: 'dlya-pu-remney', title: 'Для круглых и V-образных ПУ ремней', description: 'Сварочные утюжки, зажимы и резаки.' },
      { slug: 'dlya-ustanovki-zamkov', title: 'Для установки замков', description: 'Аппликаторы и монтажный инструмент Flexco / Alligator.' },
      { slug: 'dlya-ploskikh-remney', title: 'Для плоских ремней', description: 'Устройства спуска кромки и склейки.' },
    ],
    filterableFields: [],
    highlights: ['Проверенный европейский инструмент', 'Консультации по технологии стыковки'],
  },
  {
    id: 'transporternye-roliki',
    slug: 'transporternye-roliki',
    number: '17',
    title: 'Транспортёрные ролики',
    shortTitle: 'Транспортёрные ролики',
    shortDescription: 'Гладкие, ударные кольцевые, дисковые, направляющие и футерованные ролики.',
    description:
      'Ролики для ленточных конвейеров общего и тяжёлого назначения: гладкие, амортизирующие, с резиновым покрытием и дисковые для очищения обратной ветви ленты.',
    image: '/images/products/conveyor-roller-smooth.png',
    group: 'components',
    subcategories: [
      { slug: 'gladkie', title: 'Гладкие ролики', description: 'Для стандартных рабочих и холостых ветвей.' },
      { slug: 'udarnye-koltsevye', title: 'Ударные кольцевые ролики', description: 'С амортизирующими кольцами в зоне загрузки.' },
      { slug: 'diskovye', title: 'Дисковые ролики', description: 'Поддерживающие ролики с распорными втулками и без.' },
      { slug: 's-pokrytiem', title: 'Ролики с покрытием', description: 'Полиуретановая и резиновая футеровка.' },
      { slug: 'napravlyayushchie', title: 'Направляющие ролики', description: 'Для центрирования конвейерной ленты.' },
    ],
    filterableFields: [],
    highlights: ['Подбор роликов под нагрузку и ширину ленты', 'Исполнения для тяжёлых и влажных условий'],
  },
];

export const CATEGORY_GROUPS = [
  { id: 'belts' as const, label: 'Ленты' },
  { id: 'drives' as const, label: 'Приводные ремни' },
  { id: 'components' as const, label: 'Комплектующие и цепи' },
  { id: 'systems' as const, label: 'Конвейеры и оборудование' },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
