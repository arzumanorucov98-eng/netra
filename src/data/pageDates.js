/**
 * Səhifələrin real son məzmun dəyişikliyi tarixləri (dateModified).
 * Səhifənin məzmununu dəyişəndə burada tarixi yenilə — build tarixi qoyma.
 */
export const pageDates = {
  '/': '2026-12-22',
  '/haqqimizda': '2026-12-12',
  '/xidmetlerimiz': '2026-12-16',
  '/paketler': '2027-01-02',
  '/oz-paketini-yarat': '2027-01-02',
  '/kataloq': '2026-12-12',
  '/smm-xidmeti': '2026-12-31',
  '/real-is-numuneleri': '2026-12-22',
  '/arzuman-orucov': '2026-12-16',
  '/elaqe': '2026-12-16',
  '/faq': '2026-12-16',
  '/mexfilik-siyaseti': '2026-12-12',
  '/vakansiyalar': '2026-12-12',
  '/model-ol': '2026-12-12',
  serviceDetail: '2026-12-12', // src/data/serviceSeo.js
  caseStudy: '2026-12-12', // src/data/caseStudies.js (hər keys səhifəsi)
};

const MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avqust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'];
export const formatAzDate = (iso) => {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};
