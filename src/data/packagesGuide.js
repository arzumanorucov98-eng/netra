/**
 * /paketler səhifəsinin izah mətni və FAQ-ı.
 * Qiymət və ya paket tərkibi dəyişəndə: bu faylı da yenilə (CLAUDE.md-dəki siyahıya bax)
 * və pageDates['/paketler'] tarixini dəyiş.
 */

export const packagesIntro =
  'Netra Marketing-in 4 SMM paketi var: Görün 1 100 AZN, Seçil 1 790 AZN, Parla 2 490 AZN və Ulduz 3 290 AZN (aylıq qiymət). ' +
  '3 aylıq planda 10%, 6 aylıq planda 15% endirim olur. ' +
  'Hər paketə video, qrafik dizayn, story və kontent plan daxildir; Seçil, Parla və Ulduz paketlərində strategiya, xəritə profilləri və target reklamın qurulması da var. ' +
  'Reklam büdcəsi paketin qiymətinə daxil deyil, ayrıca ödənilir.';

// Müqayisə cədvəli: smmPackages.js-dəki paket tərkibindən götürülüb
export const packagesComparison = {
  columns: ['Görün', 'Seçil', 'Parla', 'Ulduz'],
  rows: [
    { label: '1 aylıq qiymət', values: ['1 100 AZN', '1 790 AZN', '2 490 AZN', '3 290 AZN'] },
    { label: '3 aylıq (ayda, −10%)', values: ['989 AZN', '1 599 AZN', '2 239 AZN', '2 959 AZN'] },
    { label: '6 aylıq (ayda, −15%)', values: ['939 AZN', '1 519 AZN', '2 119 AZN', '2 799 AZN'] },
    { label: 'Platformalar', values: ['Instagram, TikTok', 'Instagram, TikTok, Facebook', 'Instagram, TikTok, Facebook', 'Instagram, TikTok, Facebook, LinkedIn, Threads, YouTube'] },
    { label: 'Video (ayda)', values: ['12', '16', '20', '30'] },
    { label: 'Qrafik dizayn (ayda)', values: ['10', '15', '18', '25'] },
    { label: 'Story (ayda)', values: ['15', '20', '30', '40'] },
    { label: 'AI video (ayda)', values: ['—', '2', '2', '3'] },
    { label: 'Peşəkar foto (ayda)', values: ['—', '—', '15', '30'] },
    { label: 'Strategiya və kontent plan', values: ['Kontent plan', 'Var', 'Var', 'Var'] },
    { label: 'Xəritə profilləri', values: ['—', 'Google Business', 'Google, Apple', 'Google, Apple, Yandex'] },
    { label: 'Target reklamın qurulması', values: ['—', 'Var', 'Var', 'Var'] },
    { label: 'SEO', values: ['—', '—', '—', 'Var'] },
    { label: 'Veb sayt hazırlanması', values: ['—', '—', '—', '3 və 6 aylıq planda pulsuz'] },
  ],
};

export const packagesWhoFor = [
  {
    name: 'Görün (1 100 AZN/ay)',
    text: 'Instagram və TikTok-da mütəmadi görünməyə başlamaq istəyən bizneslər üçün: ayda 12 video, 10 dizayn və 15 story.',
  },
  {
    name: 'Seçil (1 790 AZN/ay)',
    text: 'Facebook-u da əlavə edib reklamla müştəri gətirmək istəyən bizneslər üçün: strategiya, Google Business profili və target reklamın qurulması daxildir.',
  },
  {
    name: 'Parla (2 490 AZN/ay)',
    text: 'Daha çox video və peşəkar fotolarla brendini güclü göstərmək istəyən bizneslər üçün: ayda 20 video, 15 foto, Google və Apple xəritə profilləri.',
  },
  {
    name: 'Ulduz (3 290 AZN/ay)',
    text: 'Altı platformada aktiv olmaq, SEO və xəritələrdə görünmək istəyən bizneslər üçün; 3 və 6 aylıq planda veb sayt pulsuz hazırlanır.',
  },
  {
    name: 'Target (200 AZN/ay) və Brend Quruculuğu (200 AZN)',
    text: 'Yalnız reklamın idarə olunmasını istəyirsinizsə Target xidməti, Instagram və Facebook səhifələrini sıfırdan qurmaq (bio, highlight dizaynı, vizual üslub) lazımdırsa Brend Quruculuğu paketi ayrıca seçilə bilər.',
  },
];

export const packagesFaq = [
  {
    question: 'SMM paketlərinin qiyməti nə qədərdir?',
    answer:
      'Aylıq qiymətlər: Görün 1 100 AZN, Seçil 1 790 AZN, Parla 2 490 AZN, Ulduz 3 290 AZN. 3 aylıq planda ayda 10%, 6 aylıq planda 15% endirim olur (məsələn, Görün 3 ay üçün ayda 989 AZN, 6 ay üçün ayda 939 AZN). Target reklamın idarə olunması ayrıca 200 AZN/ay, Brend Quruculuğu paketi 200 AZN-dir.',
  },
  {
    question: 'Reklam büdcəsi paketin qiymətinə daxildirmi?',
    answer:
      'Xeyr. Seçil, Parla və Ulduz paketlərinə target reklamın qurulması daxildir, reklam büdcəsini isə müştəri bütün paketlərdə ayrıca ödəyir.',
  },
  {
    question: 'Hansı sosial şəbəkələr idarə olunur?',
    answer: 'Görün paketində Instagram və TikTok, Seçil və Parla paketlərində Instagram, TikTok və Facebook, Ulduz paketində isə bunlara əlavə LinkedIn, Threads və YouTube idarə olunur.',
  },
  {
    question: 'Paketlər arasında əsas fərq nədir?',
    answer:
      'Fərq platformaların, aylıq video (12-dən 30-a qədər), dizayn, story, AI video və peşəkar foto sayındadır. Seçil paketindən başlayaraq strategiya, xəritə profilləri və target reklamın qurulması əlavə olunur, Ulduz paketində SEO və 3 və 6 aylıq planda pulsuz veb sayt da var.',
  },
  {
    question: 'Paket seçmək üçün necə əlaqə saxlaya bilərəm?',
    answer:
      'Paketin üzərinə klikləyib müraciət göndərə və ya +994 51 978 49 46 nömrəsinə WhatsApp ilə yaza bilərsiniz.',
  },
  {
    question: 'Paket haqqında səsli izahı necə dinləyə bilərəm?',
    answer:
      'Hər paketin kartında "Paket haqqında dinləyin" düyməsi var. Ona toxunanda paket haqqında qısa səsli izah oxuyur, yenidən toxunanda dayanır.',
  },
];
