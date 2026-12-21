export interface IndustryMatrixRow {
  application: string;
  material: string;
  equipment: string;
  notes: string;
}

export interface Industry {
  slug: string;
  title: string;
  shortTitle: string;
  shortDescription: string;
  description: string;
  image: string;
  requirements: string[];
  categorySlugs: string[];
  matrixTitle?: string;
  matrix?: IndustryMatrixRow[];
}

export const INDUSTRIES: Industry[] = [
  {
    slug: 'pishchevaya-promyshlennost',
    title: 'Пищевая промышленность',
    shortTitle: 'Пищевая промышленность',
    shortDescription: 'Гигиенические ПВХ, ПУ, гомогенные ленты REOclean, модульные ленты и мотор-барабаны IP69K.',
    description:
      'Поставляем решения для хлебопекарной, кондитерской, мясо-, птице- и рыбоперерабатывающей отраслей. Подбираем материалы с пищевыми допусками FDA, EC 10/2011 и USDA, устойчивые к жирам, кислотам и интенсивной санитарной мойке.',
    image: '/images/cat-belts.jpg',
    requirements: [
      'Прямой контакт с продуктом (допуски FDA, EC 10/2011, USDA)',
      'Стойкость к пищевым жирам, маслам, кислотам и моющим растворам',
      'Работа при низких и повышенных температурах (−40…+100 °C)',
      'Приводы и ролики с защитой IP66/IP69K',
    ],
    categorySlugs: [
      'gomogennye-lenty',
      'konveyernye-lenty',
      'modulnye-lenty',
      'roliki-motor-barabany',
      'teflonovye-lenty-ptfe',
      'metallicheskaya-setka',
    ],
    matrixTitle: 'Примеры подбора лент для хлебопекарной промышленности',
    matrix: [
      {
        application: 'Транспортировка сырого теста',
        material: 'Felt (фетровая / тканевая)',
        equipment: 'Тесторазделочные и подающие линии',
        notes: 'Предотвращает налипание влажного теста на рабочую поверхность.',
      },
      {
        application: 'Формование и закатка тестовых заготовок',
        material: 'Fabric 576070',
        equipment: 'Тестозакаточные машины Glimek',
        notes: 'Стабильный ход полотна и аккуратное сцепление с заготовкой.',
      },
      {
        application: 'Подача на упаковочное оборудование',
        material: 'Ropanyl 579891 (TPU)',
        equipment: 'Упаковочные машины Таурас-Феникс',
        notes: 'Гибкий полиуретан, работа на малых диаметрах валов.',
      },
      {
        application: 'Участки нарезки хлеба',
        material: 'Nonex 574152',
        equipment: 'Хлеборезательные машины JeremyAkra',
        notes: 'Устойчивость поверхности к механическому воздействию и износу.',
      },
    ],
  },
  {
    slug: 'logistika-pochta',
    title: 'Логистика и почта',
    shortTitle: 'Логистика / почта',
    shortDescription: 'Комплектующие для сортировочных линий, складских конвейеров и терминалов.',
    description:
      'Комплексное оснащение распределительных центров, почтовых хабов и курьерских терминалов: износостойкие ленты, приводные ролики и мотор-барабаны Interroll, модульные ленты, замки и направляющие.',
    image: '/images/hero-conveyor.jpg',
    requirements: [
      'Высокая износостойкость при круглосуточной нагрузке',
      'Низкий уровень шума и энергоэффективность приводов (КПД до 83 %)',
      'Быстрая замена лент и ремонт без длительного простоя',
    ],
    categorySlugs: [
      'konveyernye-lenty',
      'zamki-dlya-lent',
      'privodnye-remni',
      'roliki-motor-barabany',
      'modulnye-lenty',
      'oborudovanie',
      'plastikovye-napravlyayushchie',
      'privodnye-rolikovye-tsepi',
    ],
  },
  {
    slug: 'aeroporty',
    title: 'Аэропорты',
    shortTitle: 'Аэропорты',
    shortDescription: 'Негорючие багажные ленты (ATEX), системы возврата лотков, мотор-барабаны и ролики.',
    description:
      'Специализированные конвейерные решения для стоек регистрации, систем сортировки и выдачи багажа, досмотровых комплексов и интроскопов. Негорючие ленты соответствуют требованиям директивы ATEX.',
    image: '/images/hero-conveyor.jpg',
    requirements: [
      'Соответствие негорючих багажных лент директиве ATEX',
      'Бесшумная и надёжная работа при пиковых пассажиропотоках',
      'Оперативный сервисный выезд 24/7',
    ],
    categorySlugs: [
      'zamki-dlya-lent',
      'privodnye-remni',
      'roliki-motor-barabany',
      'konveyernye-lenty',
      'konveyernye-sistemy',
    ],
  },
  {
    slug: 'lesnaya-i-derevoobrabatyvayushchaya',
    title: 'Лесная и деревообрабатывающая промышленность',
    shortTitle: 'Деревообработка',
    shortDescription: 'Износостойкие ленты, плоские и приводные ремни, цепи и усиленные замки.',
    description:
      'Комплектующие для лесопильных, мебельных и плитных производств: устойчивые к абразивному воздействию конвейерные ленты, высокомоментные приводные ремни, механические соединители и роликовые цепи.',
    image: '/images/production-press.jpg',
    requirements: [
      'Стойкость к древесной пыли, смолам и абразивным нагрузкам',
      'Высокая прочность стыков и механических замков',
      'Надёжная передача крутящего момента на тяжёлых приводах',
    ],
    categorySlugs: [
      'konveyernye-lenty',
      'zamki-dlya-lent',
      'privodnye-remni',
      'ploskie-remni',
      'modulnye-lenty',
      'oborudovanie',
      'privodnye-rolikovye-tsepi',
    ],
  },
  {
    slug: 'proizvodstvo-avtomobiley',
    title: 'Производство автомобилей и комплектующих',
    shortTitle: 'Автопром',
    shortDescription: 'Синхронные зубчатые ремни, цепи, модульные ленты и инженерные конвейерные решения.',
    description:
      'Поставка комплектующих для сборочных, штамповочных и окрасочных участков автомобильных заводов и производителей автокомпонентов.',
    image: '/images/cat-drive-belts.jpg',
    requirements: [
      'Точность синхронизации и стабильность геометрии ремней и цепей',
      'Повышенная надёжность на непрерывных сборочных линиях',
      'Подбор аналогов и изготовление специальных ремней по чертежу',
    ],
    categorySlugs: [
      'privodnye-remni',
      'privodnye-rolikovye-tsepi',
      'konveyernye-lenty',
      'modulnye-lenty',
      'konveyernye-sistemy',
    ],
  },
  {
    slug: 'proizvodstvo-bumagi-i-poligrafiya',
    title: 'Производство бумаги и полиграфия',
    shortTitle: 'Бумага и полиграфия',
    shortDescription: 'Плоские ремни RAPPLON®, фрикционные протяжные ремни и ленты с точным ходом.',
    description:
      'Решения для бумагоделательного, картонажного и полиграфического оборудования: плоские высокоскоростные ремни RAPPLON®, специальные ремни с покрытиями, зубчатые синхронные ремни и цепи.',
    image: '/images/cat-drive-belts.jpg',
    requirements: [
      'Стабильный коэффициент трения на высоких скоростях подачи',
      'Антистатические свойства при работе с бумагой и картоном',
      'Минимальное растяжение ремней',
    ],
    categorySlugs: [
      'ploskie-remni',
      'spetsialnye-remni',
      'privodnye-remni',
      'konveyernye-lenty',
      'privodnye-rolikovye-tsepi',
    ],
  },
  {
    slug: 'tabachnaya-promyshlennost',
    title: 'Табачная промышленность',
    shortTitle: 'Табачная промышленность',
    shortDescription: 'Синтетические и полиуретановые ленты, специальные ремни и приводные компоненты.',
    description:
      'Комплектующие для производственных и упаковочных линий табачной отрасли с высокими требованиями к чистоте, скорости и стабильности технологического процесса.',
    image: '/images/cat-belts.jpg',
    requirements: [
      'Отсутствие загрязнения и пыления полотна',
      'Точность работы на высокоскоростных упаковочных линиях',
      'Долговечность при многосменном режиме',
    ],
    categorySlugs: [
      'konveyernye-lenty',
      'spetsialnye-remni',
      'privodnye-remni',
      'modulnye-lenty',
    ],
  },
];

export function getIndustryBySlug(slug: string): Industry | undefined {
  return INDUSTRIES.find((i) => i.slug === slug);
}
