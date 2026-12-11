/**
 * Partnyor loqolarının Instagram linkləri (yalnız loqolara qoyulur).
 * Firestore-dakı partnyor adları fərqli yazıla bilər, ona görə açar sözlə uyğunlaşdırılır.
 */
const IG = (handle) => `https://www.instagram.com/${handle}/`;

const links = [
  { match: ['cleaning'], url: IG('cleaning.express.service') },
  { match: ['məhəccər', 'meheccer', 'mehecceraz'], url: IG('mehecceraz') },
  { match: ['tərlan', 'terlan'], url: IG('terlanoglu.inshaat') },
  { match: ['arv'], url: IG('arvdoors.azerbaycan') },
  { match: ['lux'], url: IG('lux.cleaner.temizlik') },
  { match: ['lumi'], url: IG('lumi.azerbaycan') },
  { match: ['çiçək', 'cicek'], url: IG('temizlik.xidmeti.cicek') },
  { match: ['xəzər', 'xezer'], url: IG('xezer.stone') },
  { match: ['könül', 'konul', 'nəcəfli', 'necefli'], url: IG('drkonulnecefli') },
];

const lumi = { name: 'LUMI', logo: '/partners/lumi.jpg', category: 'Uşaq Geyimləri' };

const linkFor = (name = '') => {
  // 'az' lokalı I → ı edir (LUMI → lumı), ona görə hər iki variant yoxlanılır
  const n = `${name.toLocaleLowerCase('az')} ${name.toLowerCase()}`;
  return links.find((l) => l.match.some((m) => n.includes(m)))?.url;
};

/** Partnyorlara Instagram linkini əlavə edir və LUMI-ni siyahıya qoşur */
export const enrichPartners = (list = []) => {
  const withLumi = list.some((p) => /lumi/i.test(p.name || '')) ? list : [...list, lumi];
  return withLumi.map((p) => {
    const url = linkFor(p.name);
    return url ? { ...p, instagram: url } : p;
  });
};
