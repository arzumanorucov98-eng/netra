/**
 * Real iş nümunələri (keyslər).
 * Məlumat mənbəyi: müştəri Instagram profillərinin ekran görüntüləri (11.12.2026).
 * Saytda izləyici/baxış sayları göstərilmir (sahibin istəyi).
 * Görüntülər: public/is-numuneleri/<slug>-N.jpg
 */

export const CASES_DATE = '11 dekabr 2026';

export const caseStudies = [
  {
    slug: 'madamia',
    date: '2026-12-22', // bu keysin öz dateModified/lastmod tarixi
    metaTitle: 'Madamia kosmetika: Instagram SMM işi | Netra Marketing',
    name: 'Madamia — Kosmetika',
    instagram: 'madamia.cosmetika',
    industry: 'Kosmetika mağazası',
    logo: '/partners/madamia.jpg',
    title: 'Madamia: kosmetika mağazası üçün vahid brend üslubunda Instagram səhifəsi',
    metaDescription: 'Madamia kosmetika mağazası üçün Instagram idarəçiliyi: 9 postluq grid kampaniyası, məhsul post seriyası, interaktiv postlar və bordo-çəhrayı brend üslubu.',
    services: ['SMM idarəçiliyi', 'Post dizaynı', 'Brend üslubu', 'Kampaniya dizaynı'],
    about: 'Madamia Bakıda saç və bədən baxımı məhsulları satan kosmetika mağazasıdır: xaricdən seçilmiş şampun, kondisioner və duş gelləri təklif edir. Bakı və bölgələrə çatdırılma var, sifarişlər Instagram Direct-dən qəbul olunur.',
    challenge: 'Kosmetika alıcısı məhsulu əlinə almadan seçir, ona görə səhifə ilk baxışdan keyfiyyət hissi verməli, hər məhsulun nəyə yaradığını aydın göstərməli və sifariş yolunu sadə etməli idi.',
    whatWeDid: [
      'Loqonun bordo və çəhrayı rənglərinə uyğun vahid vizual üslub və məhsul post şablonları.',
      'Profildə bir-birinə bağlanan 9 postluq grid kampaniyası: "Keyfiyyətindən 100% əmin olduğumuz, özümüz istifadə edib razı qaldığımız məhsullardır".',
      'Məhsulun faydasını başlıqda deyən post seriyası: "Jenşenli şampun — yumşaq və parlaq saç üçün", "Limonlu pilinq — kobud dərini hamarlayan duş geli", "Qızılı parıltı — kollagenli duş geli", "Duş skrabı", "Arqan yağı".',
      'İzləyicini cavab verməyə çəkən interaktiv postlar: "Beş ətir. Hansı səninkidir?".',
      'Story bölmələri: Baxım məhsulları, Bədənə qulluq, Çatdırılma, Sabunlar.',
    ],
    resultText: 'Səhifə vahid brend üslubunda qurulub: profilə girən izləyici ilk baxışdan mağazanın keyfiyyət vədini, hər məhsulun nəyə yaradığını və sifarişin Direct-dən verildiyini görür.',
  },
  {
    slug: 'lumi',
    // Google nəticəsində kəsilməsin deyə qısa <title> (≤60 simvol)
    metaTitle: 'LUMI uşaq geyimləri: Instagram SMM işi | Netra Marketing',
    name: 'LUMI — Uşaq Geyimləri',
    instagram: null,
    industry: 'Uşaq geyimləri mağazası',
    logo: '/partners/lumi.jpg',
    title: 'LUMI: uşaq geyimləri mağazası üçün Instagram səhifəsinin sıfırdan qurulması',
    metaDescription: 'LUMI uşaq geyimləri mağazası üçün Instagram səhifəsinin sıfırdan qurulması: brend üslubu, endirim kampaniyaları, məhsul postları və Reels.',
    services: ['Brend quruculuğu', 'Post dizaynı', 'Reels və video'],
    about: 'LUMI Bakıda körpə və uşaq geyimləri mağazasıdır: qız və oğlan uşaqları üçün geyim, ayaqqabı və aksesuarlar satır, bütün bölgələrə çatdırılma edir.',
    challenge: 'Yeni açılan mağaza üçün Instagram səhifəsi ilk gündən peşəkar görünməli, məhsulları və kampaniyaları aydın təqdim etməli idi.',
    whatWeDid: [
      'Səhifənin sıfırdan qurulması: brend rəngləri, highlight qapaqları (Donlar, Endirim, Oğlan tişörtləri, Aksesuarlar).',
      'Endirim kampaniyaları: "Endirim 25%", "Bütün ayaqqabılara 20% endirim", "Böyük endirim başladı".',
      'Profildə bir-birinə bağlanan 6 postluq "Yeni il endirimi 25%" kampaniya dizaynı.',
      'Məhsul postları: "Çəhrayı atlaz don", "Nano don" və uşaq modelləri ilə çəkilişlər.',
      'Reels və interaktiv postlar ("1, yoxsa 2?").',
    ],
    resultText: 'Səhifə yeni qurulub: brend üslubu, highlight bölmələri və ilk kampaniya paylaşımları hazırdır.',
  },
  {
    slug: 'cicek-temizlik',
    metaTitle: 'Çiçək Təmizlik: SMM və Reels işi | Netra Marketing',
    name: 'Çiçək Təmizlik Xidməti',
    instagram: 'temizlik.xidmeti.cicek',
    industry: 'Təmizlik xidməti',
    logo: '/partners/cicek.jpg',
    title: 'Çiçək Təmizlik: kampaniya yönümlü SMM və diqqət çəkən Reels',
    metaDescription: 'Çiçək Təmizlik Xidməti üçün Instagram idarəçiliyi: "Qonşunu gətir" kampaniyası, qiymət postları, real obyektlərdən videolar və vahid vizual üslub.',
    services: ['SMM idarəçiliyi', 'Reels və video', 'Kampaniya ideyaları', 'Post dizaynı'],
    about: 'Çiçək Təmizlik Xidməti ev, divan və məkan təmizliyi ilə məşğul olur, ekoloji vasitələrlə işlədiyini vurğulayır. Instagram ilə yanaşı TikTok-da da fəaliyyət göstərir.',
    challenge: 'Təmizlik xidmətində müştəri tez qərar verir, amma çox seçimi var. Məqsəd fərqlənən, yadda qalan və müştərinin özünün dostlarına göndərəcəyi kontent yaratmaq idi.',
    whatWeDid: [
      'Tövsiyə kampaniyası: "Qonşunu gətir — endirim qazan".',
      'Qiymət və paket postları: "5 saatlıq təmizlik — 79 AZN", "Şok qiymətə divan təmizliyi".',
      'Tənqidi və düşündürən başlıqlar: "Ucuz qiymət keyfiyyəti öldürür", "Evdə antisanitar".',
      'Real obyektlərdən videolar: Yuxu Lounge və Luxor restoranında görülən işlər, təmir sonrası təmizlik.',
      'Yaşıl korporativ geyim və vahid vizual üslub; Rəylər, Divan təmizliyi, Ev təmizliyi və Əməkdaşlıq story bölmələri.',
    ],
    resultText: 'Səhifə kampaniya və qiymət təklifləri üzərində qurulub ki, izləyici birbaşa WhatsApp-a yazsın. Tövsiyə kampaniyası mövcud müştərilərin yeni müştəri gətirməsinə şərait yaradır.',
  },
  {
    slug: 'lux-cleaner',
    metaTitle: 'Lux Cleaner: təmizlik şirkəti SMM işi | Netra Marketing',
    name: 'Lux Cleaner',
    instagram: null,
    industry: 'Təmizlik xidməti',
    logo: '/partners/luxcleaner.jpg',
    title: 'Lux Cleaner: ev, ofis, maşın və divan təmizliyi üçün SMM və video',
    metaDescription: 'Lux Cleaner üçün Instagram idarəçiliyi: əvvəl-sonra videolar, divan və dərin təmizlik Reels-ləri, qiymət postları və vahid vizual üslub. Netra iş nümunəsi.',
    services: ['SMM idarəçiliyi', 'Reels və video', 'Post dizaynı'],
    about: 'Lux Cleaner ev, ofis, maşın və divan təmizliyi, dərin və peşəkar təmizlik xidmətləri göstərir. Avtomobil salonu, kimyəvi təmizlik və təmir sonrası təmizlik də xidmətləri arasındadır.',
    challenge: 'Divan və dərin təmizlik xidmətində ən güclü arqument nəticənin özüdür. Kontentin əsas işi "əvvəl və sonra" fərqini izləyiciyə inandırıcı göstərmək idi.',
    whatWeDid: [
      'Əvvəl-sonra Reels-ləri: "Divandan çıxan çirkli suya bax!", "Divanda taxta biti", "Görün bu evi nə halda saldılar".',
      'Qiymət postları: "8 saatlıq təmizlik — 90 AZN", "Divan təmizliyi — 9 AZN-dən".',
      'Dərin təmizlik, təmir sonrası təmizlik və komanda haqqında videolar ("Peşəkar komanda").',
      'Xidmətlərə görə ayrılmış story bölmələri: avtomobil, kimyəvi təmizlik, təmir sonrası.',
    ],
    resultText: 'Əvvəl-sonra formatlı videolar xidmətin nəticəsini sözsüz göstərir və səhifəni yeni auditoriyaya çatdırır. Qiymət postları isə marağı dərhal müraciətə çevirir.',
  },
  {
    slug: 'xezer-stone',
    metaTitle: 'Xəzər Stone: tikinti şirkəti SMM işi | Netra Marketing',
    name: 'Xəzər Stone',
    instagram: 'xezer.stone',
    industry: 'Tikinti və təmir',
    logo: '/partners/xezerstone.jpg',
    title: 'Xəzər Stone: tikinti və təmir şirkəti üçün premium vizual SMM',
    metaDescription: 'Xəzər Stone üçün Instagram idarəçiliyi: premium vizual üslub, layihə videoları, standart, komfort və premium təmir qiymətləri haqqında Reels.',
    services: ['SMM idarəçiliyi', 'Reels və video', 'Post dizaynı', 'Brend üslubu'],
    about: 'Xəzər Stone təmir, tikinti və dizayn şirkətidir: mənzil və villa təmiri, obyekt və tikinti işləri görür.',
    challenge: 'Təmirdə müştəri böyük məbləğ xərcləyir və iki sualın cavabını axtarır: "Nəticə necə görünəcək?" və "Nə qədər başa gələcək?". Kontent hər iki suala cavab verməli və şirkəti premium seqmentdə göstərməli idi.',
    whatWeDid: [
      'Qızılı-tünd tonlarda vahid premium vizual üslub.',
      'Layihə videoları seriyası: "Layihələrimizə baxın", "Təmir işinə baxın".',
      'Qiymət seqmentlərinə görə videolar: "Standart təmirin qiymətinə bax", "Komfort təmirin qiymətinə bax", "Premium təmirin qiymətinə baxın".',
      'Təmir prosesi, layihələr və rəylər üçün ayrıca story bölmələri.',
    ],
    resultText: 'Qiymət haqqında açıq danışan videolar səhifədə ən yüksək marağı yaradan kontentə çevrilib. Vahid premium üslub isə şirkəti yüksək seqmentdə təqdim edir.',
  },
  {
    slug: 'arv-doors',
    metaTitle: 'ARV Doors: avtomatik qapı şirkəti SMM işi | Netra Marketing',
    name: 'ARV Doors',
    instagram: null,
    industry: 'Avtomatik qapılar və şlaqbaumlar',
    logo: '/partners/arvdoors.jpg',
    title: 'ARV Doors: avtomatik qapı və şlaqbaum şirkəti üçün video SMM',
    metaDescription: 'ARV Doors üçün Instagram idarəçiliyi: jalüz qapı və şlaqbaum videoları, Abler alətlərinin təqdimatı və insanlı Reels. Netra Marketing iş nümunəsi.',
    services: ['SMM idarəçiliyi', 'Reels və video', 'Məhsul çəkilişi'],
    about: 'ARV Doors jalüz qapılar, avtomatik qapılar və şlaqbaumlar satır, peşəkar quraşdırma və texniki dəstək göstərir. Abler alətlərini də təqdim edir.',
    challenge: 'Texniki məhsul satan səhifələr çox vaxt quru kataloqa çevrilir. Məqsəd məhsulu canlı göstərmək və səhifəyə insan siması qatmaq idi.',
    whatWeDid: [
      'Jalüz qapı və şlaqbaumların işini göstərən video seriyası.',
      'Abler alətlərinin təqdimatı: "Hər iş üçün daha güclü", "1250W güc, 26 mm ölçü", qaynaq aparatı.',
      'İnsanlı Reels: təqdimatçı və ustaların kamerada danışdığı videolar.',
      'İş prosesi, aksesuarlar və rəylər üçün story bölmələri.',
    ],
    resultText: 'Məhsulun necə işlədiyini göstərən qısa videolar səhifədə ən yaxşı nəticə verən kontentə çevrilib, insanlı Reels isə texniki məhsula canlı sima qatır.',
  },
  {
    slug: 'mehecceraz',
    metaTitle: 'Məhəccər.az: məhəccər şirkəti SMM işi | Netra Marketing',
    name: 'Məhəccər.az',
    instagram: 'mehecceraz',
    industry: 'Məhəccər sistemləri',
    logo: '/partners/mehecceraz.jpg',
    title: 'Məhəccər.az: şüşə və alüminium məhəccər şirkəti üçün SMM və dizayn',
    metaDescription: 'Məhəccər.az üçün Instagram idarəçiliyi: məhəccər model seriyaları, real layihə videoları və vahid brend dizaynı. Netra Marketing-in iş nümunəsi.',
    services: ['SMM idarəçiliyi', 'Post dizaynı', 'Reels və video', 'Brend üslubu'],
    about: 'Məhəccər.az şüşə və alüminium məhəccər sistemləri, duş kabinləri və cam balkonlar üzrə ixtisaslaşıb. Dizayn və quraşdırma xidməti göstərir, Bakı daxili çatdırılma və quraşdırma pulsuzdur.',
    challenge: 'Məhəccər alıcısı vizual düşünür: məhsulun öz məkanında necə görünəcəyini görmək istəyir. Kontent müxtəlif məkanlara uyğun modelləri göstərməli və etibar yaratmalı idi.',
    whatWeDid: [
      'Göy-ağ rənglərdə vahid brend üslubu və post şablonları.',
      'Model seriyaları: "Şüşəli məhəccər", "Baconka məhəccər", "Pilləkəniniz üçün şüşəli məhəccərlər", "Balkon məhəccər sistemləri".',
      'Real layihə: "Mayak Residence bizi seçdi".',
      'Məkana uyğun seçim mövzuları: "Məkanınıza uyğun məhəccər seçimi", "Zövqünüzə uyğun məhəccərlər".',
      'Duş kabin, dəmir məhəccər və rəylər üçün story bölmələri.',
    ],
    resultText: 'Müxtəlif məkanlara uyğun model videoları alıcıya məhsulun öz evində necə görünəcəyini təsəvvür etməyə kömək edir. Mayak Residence kimi real layihələr etibarı gücləndirir.',
  },
  {
    slug: 'dr-konul-necefli',
    metaTitle: 'Dr. Könül Nəcəfli: həkim üçün SMM işi | Netra Marketing',
    name: 'Dr. Könül Nəcəfli',
    instagram: 'drkonulnecefli',
    industry: 'Tibb — nevrologiya',
    logo: '/partners/konulnecefli.jpg',
    title: 'Dr. Könül Nəcəfli: həkim üçün ekspert kontent və şəxsi brend',
    metaDescription: 'Nevroloq Dr. Könül Nəcəfli üçün Instagram idarəçiliyi: maarifləndirici ekspert videoları və həkimin şəxsi brendinin qurulması. Netra iş nümunəsi.',
    services: ['Şəxsi brend', 'Ekspert videoları', 'SMM idarəçiliyi'],
    about: 'Dr. Könül Nəcəfli nevroloqdur: nevroz, panik atak, baş ağrıları, Parkinson və epilepsiya müalicəsi ilə məşğul olur, Bakıda Nərgiz klinikasında qəbul edir.',
    challenge: 'Tibbdə pasiyent həkimi seçməzdən əvvəl ona etibar etmək istəyir. Reklamdan çox, həkimin biliyini və yanaşmasını göstərən maarifləndirici kontent lazım idi.',
    whatWeDid: [
      'Həkimin kamerada danışdığı maarifləndirici videolar seriyası.',
      'Pasiyentlərin real suallarına cavab verən mövzular: "Miqren ağrısı ilə adi baş ağrısının fərqləri", "Boyun ağrıyanda baş da ağrıyır?", "Panik atak və nəfəs darlığı", "Baş gicəllənməsi və MRT", "Qrıja, yoxsa protruziya?".',
      'Tibbi mövzulara uyğun sakit, etibar yaradan vizual üslub.',
      'Story bölmələri: Geri dönüşlər, Portfolio, Məlumat, Xəstəliklər.',
    ],
    resultText: 'Pasiyentlərin həqiqətən axtardığı suallara cavab verən ekspert videoları ən geniş auditoriyaya çatır və həkimə etibarı reklamdan daha güclü formalaşdırır.',
  },
];

export const getCaseBySlug = (slug) => caseStudies.find((c) => c.slug === slug);
// Şəkil dəyişəndə IMG_V-ni yenilə: brauzer keşi (7 gün) köhnə şəkli göstərməsin.
export const IMG_V = '?v=20261212';
export const caseCard = (slug) => `/is-numuneleri/${slug}-card.jpg${IMG_V}`;
export const caseImages = (slug) => {
  const counts = { 'arv-doors': 3, mehecceraz: 3, lumi: 3 };
  return Array.from({ length: counts[slug] || 2 }, (_, i) => `/is-numuneleri/${slug}-${i + 1}.jpg${IMG_V}`);
};
