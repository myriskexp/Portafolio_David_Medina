import type { Lang } from '../../i18n/home';
export const makeFmt = (lang: Lang) => {
  const loc = lang === 'es' ? 'de-DE' : 'en-US';
  return (n: number, d = 0) => n.toLocaleString(loc, { minimumFractionDigits: d, maximumFractionDigits: d });
};
