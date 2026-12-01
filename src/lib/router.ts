export type PageRoute =
  | '/'
  | '/services/'
  | '/1c_licence/'
  | '/bitrix_licenses/'
  | '/portfolio/'
  | '/cooperation/'
  | '/contacts/'
  | '/privacy/'
  | '/consent/';

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/services/',
  '/1c_licence/',
  '/bitrix_licenses/',
  '/portfolio/',
  '/cooperation/',
  '/contacts/',
  '/privacy/',
  '/consent/',
];

export function normalizePath(rawPath: string): PageRoute {
  const pathOnly = rawPath.split('#')[0].split('?')[0].trim();
  if (!pathOnly || pathOnly === '/') return '/';
  const withSlash = pathOnly.endsWith('/') ? pathOnly : `${pathOnly}/`;
  if (VALID_ROUTES.includes(withSlash as PageRoute)) {
    return withSlash as PageRoute;
  }
  return '/';
}

export const PAGE_TITLES: Record<PageRoute, string> = {
  '/': 'Богатыри в IT, официальный партнёр 1С и Битрикс24',
  '/services/': 'Автоматизация 1С и Битрикс24, внедрение и интеграции | Богатыри в IT',
  '/1c_licence/': 'Купить лицензию 1С, цены и подбор комплекта | Богатыри в IT',
  '/bitrix_licenses/': 'Тарифы Битрикс24, купить и продлить лицензию | Богатыри в IT',
  '/portfolio/': 'Кейсы внедрения 1С и Битрикс24, реальные проекты | Богатыри в IT',
  '/cooperation/': 'Специалистам 1С, работа в кооперативе без франшизы | Богатыри в IT',
  '/contacts/': 'Контакты, 1С и Битрикс24, Челябинск и Краснодар | Богатыри в IT',
  '/privacy/': 'Политика конфиденциальности | Богатыри в IT',
  '/consent/': 'Согласие на обработку персональных данных | Богатыри в IT',
};
