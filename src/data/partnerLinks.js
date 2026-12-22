/**
 * Partnyor loqolarının Instagram linkləri (yalnız loqolara qoyulur).
 * Firestore-dakı partnyor adları fərqli yazıla bilər, ona görə açar sözlə uyğunlaşdırılır.
 */
const IG = (handle) => `https://www.instagram.com/${handle}/`;

const links = [
  { match: ['cleaning'], url: IG('cleaning.express.service') },
  { match: ['məhəccər', 'meheccer', 'mehecceraz'], url: IG('mehecceraz') },
  { match: ['arv'], url: IG('arvdoors.azerbaycan') },
  { match: ['lux'], url: IG('lux.cleaner.temizlik') },
  { match: ['lumi'], url: IG('lumi.azerbaycan') },
  { match: ['çiçək', 'cicek'], url: IG('temizlik.xidmeti.cicek') },
  { match: ['xəzər', 'xezer'], url: IG('xezer.stone') },
  { match: ['madamia', 'mada mia'], url: IG('madamia.cosmetika') },
  { match: ['könül', 'konul', 'nəcəfli', 'necefli'], url: IG('drkonulnecefli') },
];

const lumi = { name: 'LUMI', logo: '/partners/lumi.jpg', category: 'Uşaq Geyimləri' };
const madamia = { name: 'Madamia', logo: '/partners/madamia.jpg', category: 'Kosmetika' };

// Saytdan götürülmüş müştərilər (Firestore-da qalsa da göstərilmir)
const HIDDEN = /t[əe]rlan/i;

const linkFor = (name = '') => {
  // 'az' lokalı I → ı edir (LUMI → lumı), ona görə hər iki variant yoxlanılır
  const n = `${name.toLocaleLowerCase('az')} ${name.toLowerCase()}`;
  return links.find((l) => l.match.some((m) => n.includes(m)))?.url;
};

/** Partnyorlara Instagram linkini əlavə edir; LUMI və Madamia Firestore-da yoxdursa, siyahıya qoşur, HIDDEN-dəkiləri çıxarır */
export const enrichPartners = (all = []) => {
  const list = all.filter((p) => !HIDDEN.test(p.name || ''));
  const withLumi = list.some((p) => /lumi/i.test(p.name || '')) ? list : [...list, lumi];
  const withExtra = withLumi.some((p) => /mada\s?mia/i.test(p.name || '')) ? withLumi : [...withLumi, madamia];
  return withExtra.map((p) => {
    const url = linkFor(p.name);
    return url ? { ...p, instagram: url } : p;
  });
};
