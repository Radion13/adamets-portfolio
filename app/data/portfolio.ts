export const contacts: { label: string; href: string | null; hidden?: boolean }[] = [
  { label: 'telegram', href: 'https://t.me/Radion013' },
  { label: 'linkedin', href: 'https://www.linkedin.com/in/radion-adamets-4872a11b7/' },
  { label: 'email', href: 'mailto:Radion094@gmail.com' },
  { label: 'dribbble', href: 'https://dribbble.com/Adamets' },
  { label: 'instagram', href: 'https://www.instagram.com/radion.adamets/' },
  { label: 'hh', href: null, hidden: true },
]

export const resumeUrl: string | null = '/cv.pdf'

export interface PortfolioCompany {
  name: string
  href?: string
  logo?: string
  logoWidth?: number
  logoHeight?: number
  description: string[]
  role: string
}

export interface CaseImage {
  src: string
  width: number
  height: number
  alt: string
}

export type CasePhone = CaseImage

export interface CaseSheetContent {
  id: string
  title: string
  href: string
}

export interface BrowserCaseContent extends CaseSheetContent {
  description: string
  preview: CaseImage
}

export interface FeaturedCaseContent extends CaseSheetContent {
  description: string
  phone: CasePhone
}

export const eurasianBank: PortfolioCompany = {
  name: 'Eurasian bank',
  href: 'https://eubank.kz/ru',
  logo: '/images/859-6987-imgImg.svg',
  description: [
    'Раздел «Госуслуги» и «Мои документы» в новом приложении Евразийского банка, разработанные с нуля.',
    'Сервисы: Оплаты штрафа и налога / регистрация брака / покупка госномера / регистрация ИП / информация об осмс и другие.',
  ],
  role: 'Спроектировал ключевые сценарии работы продукта и с нуля разработал интерфейс.',
}

export const upcomingCases = [
  { title: 'Мои документы', artwork: 'documents' },
  { title: 'Покупка госномера', artwork: 'plates' },
  { title: 'Регистрация брака', artwork: 'marriage' },
  { title: 'Регистрация ИП', artwork: 'business' },
] as const

export const eurasianFeaturedCase: FeaturedCaseContent = {
  id: 'government-services',
  title: 'Раздел «Госуслуги»',
  href: 'https://eubank.kz/ru',
  description: 'Спроектировал ключевые сценарии работы продукта и с нуля разработал интерфейс.',
  phone: {
    src: '/images/phone-services.png',
    width: 667,
    height: 1020,
    alt: 'Раздел «Госуслуги»: документы, налоги, штрафы и другие сервисы',
  },
}

export const alfaBank: PortfolioCompany = {
  name: 'Alfa-Bank',
  logo: '/images/alfa-bank-logo.svg',
  logoWidth: 58.3377,
  description: [
    'Сегмент «Пенсионеры» и «Социальное казначейство»',
    'Продукты: Раздел пенсия / Возврат трат в аптеках / Велком бонусы / Защита от мошенников / Цифровой профиль / Калькулятор соц. выплат / Восстановление пароля от госуслуг',
  ],
  role: 'Разработал логику, спроектировал ключевые продуктовые сценарии, а также с нуля создал интерфейс.',
}

export const alfaFeaturedCase: FeaturedCaseContent = {
  id: 'pension',
  title: 'Раздел «Пенсия»',
  href: 'https://alfabank.ru/everyday/pensioner/pensiya/',
  description: 'Позволяет следить за поступлением пенсий, получать информацию по доступным бонусам и акциям',
  phone: {
    src: '/images/phone-pension.png',
    width: 1001,
    height: 1530,
    alt: 'Раздел «Пенсия» в приложении Альфа-Банка: зачисления, бонусы и акции',
  },
}

export const alfaUpcomingCases = [
  {
    title: 'Возврат трат в аптеках',
    artwork: 'documents',
    phone: { src: '/images/phone-pharmacy.png', width: 891, height: 1177, alt: 'Возврат трат за покупки в аптеках в приложении Альфа-Банка' },
  },
  {
    title: 'Велком бонусы',
    artwork: 'plates',
    phone: { src: '/images/phone-welcome.png', width: 891, height: 1177, alt: 'Бонусы за перевод пенсии в Альфа-Банк' },
  },
  {
    title: 'Защита от мошенников',
    artwork: 'marriage',
    phone: { src: '/images/phone-protection.png', width: 891, height: 1177, alt: 'Защита от мошенников и возврат похищенных денег в приложении Альфа-Банка' },
  },
  {
    title: 'Цифровой профиль',
    artwork: 'business',
    phone: { src: '/images/phone-digital-profile.png', width: 891, height: 1177, alt: 'Цифровой профиль и государственные сервисы в приложении Альфа-Банка' },
  },
] as const

export const codecraft: PortfolioCompany = {
  name: 'Codecraft',
  logo: '/images/codecraft-logo.svg',
  logoWidth: 95,
  logoHeight: 58,
  description: ['ЦИФРОВАЯ СИСТЕМА «KEDEN»/\nСервис поиска Кода ТН ВЭД /\nSmart Cargo'],
  role: 'Проектирование сложных B2B-систем и пользовательских сценариев с учетом edge-cases. Участие в создании и развитии дизайн-системы.',
}

export const codecraftCases: BrowserCaseContent[] = [
  {
    id: 'keden',
    title: 'ЦС«KEDEN»',
    href: 'https://keden.kgd.gov.kz/',
    description: 'Инновационное программное обеспечение для эффективного управления перевозками товаров',
    preview: { src: '/images/browser-keden.png', width: 933, height: 994, alt: 'Цифровая система KEDEN: создание декларации и сведения о перевозке товаров' },
  },
  {
    id: 'tnved',
    title: 'Сервис поиска Кода ТН ВЭД',
    href: 'https://keden.kgd.gov.kz/tnved',
    description: 'Сервис подбора кода товара с информацией тарифном и нетарифном регулированиях',
    preview: { src: '/images/browser-tnved.png', width: 933, height: 994, alt: 'Сервис поиска кода ТН ВЭД: дерево категорий и поиск товаров' },
  },
]

export const otherProjects: PortfolioCompany = {
  name: 'Другие проекты',
  description: ['Приложение для трекинга сна /\nСистема управления показаниями электросетей /\nПриложение для инвестиций в недвижимость'],
  role: 'Проектирование сценариев. Разработка интерфейса. Проведение исследований.',
}

export const otherProjectCases = [
  {
    title: 'BabySleep',
    artwork: 'documents',
    phone: { src: '/images/phone-babysleep.png', width: 891, height: 1177, alt: 'BabySleep: таймер ночного сна ребёнка' },
  },
  {
    title: 'BaspanaHab',
    artwork: 'plates',
    phone: { src: '/images/phone-baspanahab.png', width: 891, height: 1177, alt: 'BaspanaHab: маркетплейс недвижимости и карточка жилого комплекса' },
  },
] as const
