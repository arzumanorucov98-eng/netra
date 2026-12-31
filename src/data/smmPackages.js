/**
 * Aylıq SMM paketləri (31 dekabr 2026-dan): Görün, Seçil, Parla, Ulduz.
 * Bu paketlərin mənbəyi koddur (müddət planları və səsli izah admin paneldə saxlanmır).
 * Firestore "packages"-dəki köhnə Start/Standart/Premium/VIP qeydləri saytda göstərilmir (mergePackages).
 * Qiymət dəyişəndə: CLAUDE.md-dəki siyahıdakı faylları da yenilə və pageDates-də '/paketler' tarixini dəyiş.
 */

// saving = ayda ödəməyə (1 aylıq qiymətə) görə qənaət
const plans = (one, three, six) => [
  { months: 1, perMonth: one, total: one, discount: 0, saving: 0, savingPerMonth: 0 },
  { months: 3, perMonth: three, total: three * 3, discount: 10, saving: (one - three) * 3, savingPerMonth: one - three, recommended: true },
  { months: 6, perMonth: six, total: six * 6, discount: 15, saving: (one - six) * 6, savingPerMonth: one - six },
];

// Kart və "Ətraflı"-da əvvəlcədən seçilən müddət (3 aylıq tövsiyə olunur)
export const DEFAULT_MONTHS = 3;

export const smmPackages = [
  {
    id: 'gorun',
    name: 'Görün',
    smm: true,
    price: '1 100 AZN / Ay',
    plans: plans(1100, 989, 939),
    description: 'Sosial mediada mütəmadi görünməyə başlamaq istəyən bizneslər üçün.',
    platforms: 'Instagram, TikTok',
    features: [
      'Instagram və TikTok səhifələrinin idarə olunması',
      'Ayda 12 video',
      'Ayda 10 qrafik dizayn',
      'Ayda 15 story',
      'Aylıq kontent plan',
    ],
    audio: '/audio/paket-gorun.mp3',
    audioText:
      'Görün paketi sosial mediada mütəmadi görünməyə başlamaq istəyən bizneslər üçündür. Instagram və TikTok səhifələrinizi biz idarə edirik: ayda on iki video, on qrafik dizayn və on beş story hazırlayırıq, aylıq kontent planını da qururuq. Bir aylıq qiyməti min yüz manatdır, üç və altı aylıq planlarda endirim var. Reklam büdcəsi ayrıca ödənilir.',
  },
  {
    id: 'secil',
    name: 'Seçil',
    smm: true,
    price: '1 790 AZN / Ay',
    plans: plans(1790, 1599, 1519),
    description: 'Rəqiblərin arasından seçilmək və reklamla müştəri gətirmək üçün.',
    platforms: 'Instagram, TikTok, Facebook',
    features: [
      'Instagram, TikTok və Facebook səhifələrinin idarə olunması',
      'Ayda 16 video',
      'Ayda 15 qrafik dizayn',
      'Ayda 20 story',
      'Ayda 2 AI video',
      'Strategiya və kontent plan',
      'Google Business profilinin qurulması',
      'Target reklamın qurulması',
    ],
    audio: '/audio/paket-secil.mp3',
    audioText:
      'Seçil paketi rəqiblərin arasından seçilmək istəyən bizneslər üçündür. Instagram, TikTok və Facebook səhifələrinizi idarə edirik: ayda on altı video, on beş qrafik dizayn, iyirmi story və iki süni intellekt videosu. Strategiya və kontent planı hazırlayırıq, Google Biznes profilinizi və target reklamınızı qururuq. Bir aylıq qiyməti min yeddi yüz doxsan manatdır. Reklam büdcəsi ayrıca ödənilir.',
  },
  {
    id: 'parla',
    name: 'Parla',
    smm: true,
    highlight: true,
    price: '2 490 AZN / Ay',
    plans: plans(2490, 2239, 2119),
    description: 'Brendini parlaq göstərmək və geniş auditoriyaya çatmaq üçün.',
    platforms: 'Instagram, TikTok, Facebook',
    features: [
      'Instagram, TikTok və Facebook səhifələrinin idarə olunması',
      'Ayda 20 video',
      'Ayda 18 qrafik dizayn',
      'Ayda 30 story',
      'Ayda 2 AI video',
      'Ayda 15 peşəkar foto',
      'Strategiya və kontent plan',
      'Google və Apple xəritə profilləri',
      'Target reklamın qurulması',
    ],
    audio: '/audio/paket-parla.mp3',
    audioText:
      'Parla paketi brendini parlaq göstərmək və daha geniş auditoriyaya çatmaq istəyən bizneslər üçündür. Instagram, TikTok və Facebook-da ayda iyirmi video, on səkkiz qrafik dizayn, otuz story və iki süni intellekt videosu hazırlayırıq. Ayda on beş peşəkar foto çəkirik, Google və Apple xəritə profillərinizi və target reklamınızı qururuq. Bir aylıq qiyməti iki min dörd yüz doxsan manatdır. Reklam büdcəsi ayrıca ödənilir.',
  },
  {
    id: 'ulduz',
    name: 'Ulduz',
    smm: true,
    price: '3 290 AZN / Ay',
    plans: plans(3290, 2959, 2799),
    description: 'Öz sahəsində lider olmaq istəyənlər üçün ən geniş paket.',
    platforms: 'Instagram, TikTok, Facebook, LinkedIn, Threads, YouTube',
    features: [
      'Instagram, TikTok, Facebook, LinkedIn, Threads və YouTube idarəsi',
      'Ayda 30 video',
      'Ayda 25 qrafik dizayn',
      'Ayda 40 story',
      'Ayda 3 AI video',
      'Ayda 30 peşəkar foto',
      'Strategiya və kontent plan',
      'Google, Apple və Yandex xəritə profilləri',
      'SEO',
      'Target reklamın qurulması',
      'Pulsuz veb sayt hazırlanması (3 və 6 aylıq planlarda)',
    ],
    planNotes: { 3: 'Veb sayt hazırlanması pulsuz', 6: 'Veb sayt hazırlanması pulsuz' },
    audio: '/audio/paket-ulduz.mp3',
    audioText:
      'Ulduz paketi öz sahəsində lider olmaq istəyən bizneslər üçün ən geniş paketimizdir. Instagram, TikTok, Facebook, LinkedIn, Threads və YouTube-da işləyirik: ayda otuz video, iyirmi beş qrafik dizayn, qırx story, üç süni intellekt videosu və otuz peşəkar foto. Google, Apple və Yandex xəritə profilləri, SEO və target reklam da daxildir. Üç və altı aylıq planlarda veb saytınızı pulsuz hazırlayırıq. Bir aylıq qiyməti üç min iki yüz doxsan manatdır. Reklam büdcəsi ayrıca ödənilir.',
  },
];

export const smmFromPrice = smmPackages[0].plans[0].perMonth;
export const smmToPrice = smmPackages[smmPackages.length - 1].plans[0].perMonth;

// 1100 -> "1 100"
export const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

export const planLabel = (m) => (m === 1 ? '1 aylıq' : `${m} aylıq`);

// Köhnə aylıq SMM paketləri (Firestore-da qalıb, saytda göstərilmir)
const OLD_SMM = /^(start|standart|premium|vip)\b/i;
const NEW_SMM = new RegExp(`^(${smmPackages.map((p) => p.name).join('|')})\\b`, 'i');

// Firestore paketləri (Brend Quruculuğu, Target və s.) + koddakı SMM paketləri
export const mergePackages = (list = []) => [
  ...list.filter((p) => p && !OLD_SMM.test(p.name || '') && !NEW_SMM.test(p.name || '')),
  ...smmPackages,
];
