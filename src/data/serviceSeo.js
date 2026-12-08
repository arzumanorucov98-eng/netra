/**
 * Xidmət səhifələri üçün SEO məzmunu (kodda saxlanılır).
 * Firestore-dakı qısa mətn səhifənin yuxarısında qalır; buradakı genişləndirilmiş
 * bölmələr, FAQ və meta başlıqlar onun altında göstərilir və Firestore-dan asılı deyil.
 * Qiymətlər Firestore "services" / "packages" kolleksiyaları ilə uyğun saxlanmalıdır.
 */

export const serviceSeo = {
  'instagram-ve-facebook-reklamlari': {
    metaTitle: 'Instagram və Facebook Reklamı Bakıda | Target Reklam — Netra',
    metaDescription: 'Bakıda Instagram və Facebook (Meta) target reklam xidməti: strategiya, auditoriya, reklam mətni, A/B test və aylıq hesabat. Aylıq 200 AZN.',
    body: `## Target reklam nədir və biznesinizə nə verir?
Target reklam Instagram və Facebook-da reklamınızı yalnız sizin müştəriniz ola biləcək insanlara göstərməkdir: yaş, cins, şəhər, maraq və davranışa görə. Bakıda fəaliyyət göstərən mağaza, klinika, kurs və ya xidmət şirkəti üçün bu, büdcəni boş göstərişlərə deyil, mesaj və sifariş yazacaq insanlara xərcləmək deməkdir.

## Xidmətə nə daxildir
- **Strategiya:** biznesinizin hədəfinə uyğun kampaniya növü seçilir — mesaj toplama, müraciət forması, sayta trafik və ya satış.
- **Auditoriya:** Bakı və ya bütün Azərbaycan üzrə yaş, maraq və davranışa görə dəqiq hədəfləmə; oxşar auditoriya (lookalike) və remarketinq.
- **Reklam mətni və vizual konsept:** reklamın ilk 3 saniyədə diqqət çəkməsi üçün mətn, başlıq və kreativ istiqamət.
- **A/B test:** bir neçə variant yoxlanılır, ən ucuz müraciət gətirən saxlanılır.
- **Gündəlik optimizasiya:** baha işləyən reklamlar dayandırılır, büdcə işləyənlərə köçürülür.
- **Aylıq hesabat:** nə qədər xərcləndi, neçə mesaj/müraciət gəldi, bir müraciətin qiyməti nə oldu.

## Necə işləyirik
1. **Tanışlıq:** biznesinizi, məhsulunuzu və bu günə qədər nə sınadığınızı öyrənirik.
2. **Plan:** kampaniya strukturu, auditoriyalar və aylıq büdcə tövsiyəsi hazırlanır.
3. **Başlanğıc:** reklamlar qurulur və ilk həftə yaxından izlənir.
4. **Optimizasiya:** nəticəyə görə auditoriya, mətn və büdcə düzəldilir.
5. **Hesabat:** ay sonunda nəticələr və növbəti ay üçün təkliflər.

## Reklam büdcəsi haqqında
Xidmət haqqı (aylıq 200 AZN) reklamın idarə olunması üçündür; Meta-ya ödənilən reklam büdcəsi ayrıca olur və birbaşa sizin kartınızdan çıxılır. Büdcəni biznesinizin növünə və hədəfinizə görə birlikdə müəyyən edirik. Reklamı SMM paketi ilə birlikdə istəyirsinizsə, [SMM xidməti](/smm-xidmeti) səhifəsinə baxın.`,
    faq: [
      { q: 'Instagram reklamının qiyməti nə qədərdir?', a: 'Reklamın idarə olunması aylıq 200 AZN-dir. Meta-ya ödənilən reklam büdcəsi ayrıca olur və biznesinizin hədəfinə görə birlikdə müəyyən edilir.' },
      { q: 'Reklam büdcəsini kim ödəyir?', a: 'Reklam büdcəsi birbaşa sizin bank kartınızdan Meta-ya ödənilir. Biz hesabınızda reklamları qurur və idarə edirik, pulunuz bizim üzərimizdən keçmir.' },
      { q: 'Nəticə nə vaxt görünür?', a: 'İlk mesaj və müraciətlər adətən reklam başlayan ilk günlərdə gəlir. Ən ucuz müraciət gətirən auditoriya və reklam variantı isə 1–2 həftəlik testdən sonra aydın olur.' },
      { q: 'Facebook səhifəm yoxdursa, reklam vermək olar?', a: 'Instagram reklamı üçün Facebook biznes səhifəsi və Meta Business hesabı lazımdır. Yoxdursa, onları quraşdırmağa kömək edirik.' },
    ],
  },

  'tiktok-reklamlari': {
    metaTitle: 'TikTok Reklamı Bakıda | TikTok Ads Xidməti — Netra Marketing',
    metaDescription: 'Bakıda TikTok reklam xidməti: TikTok Ads kampaniyaları, auditoriya seçimi, video konsept və optimizasiya. Aylıq 150 AZN.',
    body: `## Niyə TikTok reklamı?
TikTok Azərbaycanda gənc və orta yaşlı auditoriyanın ən çox vaxt keçirdiyi platformalardan biridir. Burada reklam "reklam kimi" yox, adi video kimi görünəndə işləyir. Ona görə TikTok reklamında əsas məsələ düzgün video formatı və düzgün auditoriyadır.

## Xidmətə nə daxildir
- **TikTok Ads hesabının qurulması** və pikselin sayta/ formaya qoşulması.
- **Kampaniya strukturu:** baxış, profilə keçid, mesaj və ya sayta trafik hədəfləri.
- **Auditoriya:** yaş, maraq və region üzrə hədəfləmə, oxşar auditoriyalar.
- **Video konsept:** reklam videosunun ilk saniyələri, mətn və musiqi istiqaməti.
- **Optimizasiya və hesabat:** hansı video daha ucuz nəticə verir, büdcə ona yönəldilir.

## Kimlər üçün uyğundur
Geyim, kosmetika, yemək, kurslar, əyləncə məkanları və gənc auditoriyaya satan hər biznes üçün. Videonu siz çəkə bilərsiniz, ya da [Reels və video montaj](/xidmetlerimiz/reels-ve-video-montaj) və [professional video çəkiliş](/xidmetlerimiz/professional-video-cekilis) xidmətlərimizdən istifadə edə bilərsiniz.

## Qiymət
TikTok reklamının idarə olunması aylıq 150 AZN-dir. TikTok-a ödənilən reklam büdcəsi ayrıca olur.`,
    faq: [
      { q: 'TikTok reklamı Instagram reklamından ucuzdur?', a: 'Bir çox sahədə TikTok-da baxış qiyməti daha aşağı olur, amma nəticə videonun keyfiyətindən və auditoriyadan asılıdır. Hansı platformanın sizin üçün sərfəli olduğunu test edərək müəyyən edirik.' },
      { q: 'Reklam üçün video kim çəkir?', a: 'Hazır videolarınız varsa, onları istifadə edirik. Yoxdursa, video çəkiliş və montaj xidmətlərimizlə reklam videosunu biz hazırlayırıq.' },
      { q: 'TikTok reklamının idarə olunması nə qədərdir?', a: 'Aylıq 150 AZN. TikTok-a ödənilən reklam büdcəsi bu məbləğə daxil deyil.' },
    ],
  },

  'professional-video-cekilis': {
    metaTitle: 'Video Çəkiliş Bakıda | Reklam və Məhsul Çəkilişi — Netra',
    metaDescription: 'Bakıda professional video çəkiliş: reklam videoları, məhsul çəkilişi, Reels və TikTok üçün kontent. Saatı 50 AZN.',
    body: `## Sosial media üçün video çəkiliş
Instagram və TikTok-da ən çox izlənən kontent qısa videodur. Biz videonu sosial media üçün çəkirik: şaquli format, ilk saniyədə diqqət çəkən kadr, məhsulu və ya xidməti aydın göstərən səhnələr.

## Nə çəkirik
- **Reklam videoları:** target reklam üçün qısa, satış yönümlü videolar.
- **Məhsul çəkilişi:** məhsulun detalları, istifadəsi və üstünlükləri.
- **Məkan və proses videoları:** restoran, klinika, mağaza, istehsal prosesi.
- **Ekspert videoları:** sahibkarın və ya mütəxəssisin kamerada danışdığı məlumatlandırıcı videolar.
- **Reels və TikTok seriyaları:** bir çəkilişdə bir neçə videoluq material.

## Çəkiliş prosesi
1. **Ssenari:** nə çəkəcəyimizi və hər videonun məqsədini əvvəlcədən planlaşdırırıq.
2. **Çəkiliş:** məkanınızda və ya razılaşdırılmış yerdə.
3. **Montaj:** videolar [Reels və video montaj](/xidmetlerimiz/reels-ve-video-montaj) xidməti ilə paylaşıma hazır vəziyyətə gətirilir.

## Qiymət
Video çəkilişin 1 saatı 50 AZN-dir. Mütəmadi video lazımdırsa, həftəlik çəkilişlər [SMM paketlərimizə](/paketler) daxildir və daha sərfəli olur.`,
    faq: [
      { q: 'Video çəkilişin qiyməti nə qədərdir?', a: 'Çəkilişin 1 saatı 50 AZN-dir. Montaj ayrıca hesablanır: sadə montaj 40 AZN, qəliz montaj 80 AZN.' },
      { q: 'Bir saatlıq çəkilişdən neçə video çıxır?', a: 'Əvvəlcədən hazırlanmış ssenari ilə bir saatda adətən bir neçə qısa video üçün material çəkmək mümkündür. Dəqiq sayı videoların növündən asılıdır.' },
      { q: 'Çəkiliş harada olur?', a: 'Adətən sizin məkanınızda — mağaza, ofis, klinika və ya restoranda. Lazım olarsa, başqa məkan da razılaşdırılır.' },
    ],
  },

  'reels-ve-video-montaj': {
    metaTitle: 'Reels Montajı Bakıda | Video Montaj Xidməti — Netra Marketing',
    metaDescription: 'Instagram Reels və TikTok üçün video montaj: altyazı, trend musiqi, effektlər, dinamik keçidlər. Sadə montaj 40 AZN, qəliz montaj 80 AZN.',
    body: `## Yaxşı montaj baxışı necə artırır?
Reels və TikTok-da izləyici ilk 1–3 saniyədə qərar verir: baxmağa davam etsin, yoxsa keçsin. Montajın işi videonu bu saniyələrdə maraqlı etmək, artıq hissələri kəsmək və mesajı aydın çatdırmaqdır.

## Montaja nə daxildir
- Videonun ritminə uyğun kəsimlər və keçidlər
- Oxunaqlı altyazılar (səssiz baxanlar üçün vacibdir)
- Trend və ya brendə uyğun musiqi
- Rəng düzəlişi, loqo və brend elementləri
- Instagram və TikTok üçün düzgün format (9:16)

## Sadə və qəliz montaj fərqi
- **Sadə montaj (40 AZN):** kəsim, musiqi, altyazı və əsas keçidlər.
- **Qəliz montaj (80 AZN):** çoxlu səhnə, effektlər, qrafika, mətn animasiyası və daha detallı iş.

Videonu özünüz telefonla çəkə bilərsiniz, ya da [professional video çəkiliş](/xidmetlerimiz/professional-video-cekilis) xidmətimizdən istifadə edə bilərsiniz. Ayda bir neçə Reels lazımdırsa, [SMM paketləri](/paketler) daha sərfəlidir.`,
    faq: [
      { q: 'Reels montajı nə qədərdir?', a: 'Sadə montaj 40 AZN, qəliz montaj 80 AZN-dir.' },
      { q: 'Telefonla çəkilmiş videonu montaj edirsiniz?', a: 'Bəli. Telefonla çəkilmiş videolar sosial media üçün tamamilə uyğundur, montajla onları peşəkar görünüşə gətiririk.' },
      { q: 'Montaj nə qədər vaxt çəkir?', a: 'Videonun həcmindən və növbədən asılıdır. Dəqiq müddəti sifariş zamanı bildiririk.' },
    ],
  },

  'post-dizaynlari': {
    metaTitle: 'Post Dizaynı Bakıda | Instagram Post və Story Dizaynı — Netra',
    metaDescription: 'Instagram və Facebook üçün post, karusel və kampaniya dizaynları, brend üslubunda. Sadə dizayn 15 AZN, qəliz dizayn 30 AZN.',
    body: `## Niyə vahid üslubda dizayn vacibdir?
İnsan səhifənizə ilk dəfə girəndə profilin ümumi görünüşünə baxır. Rənglər, şriftlər və post stili bir-birinə uyğundursa, brend peşəkar və etibarlı görünür. Dağınıq dizayn isə müştərini, xüsusən də baha məhsul və xidmətlərdə, şübhəyə salır.

## Nə hazırlayırıq
- **Feed postları:** məhsul, xidmət, kampaniya və məlumat postları
- **Karusellər:** bir neçə slaydda izah edən postlar (saxlanılma və paylaşım üçün yaxşıdır)
- **Story dizaynları və Highlight qapaqları**
- **Kampaniya vizualları:** endirim, yeni kolleksiya, bayram postları
- **Reklam vizualları:** target reklam üçün kreativlər

## Qiymət
- **Sadə dizayn — 15 AZN:** bir vizual, mətn və brend elementləri.
- **Qəliz dizayn — 30 AZN:** çox elementli kompozisiya, karusel slaydları, xüsusi qrafika.

Brendinizin hələ rəng və üslub qaydaları yoxdursa, əvvəlcə [brend inkişafı](/xidmetlerimiz/brend-inkisafi) ilə başlamağı tövsiyə edirik. Mütəmadi postlar üçün həftəlik dizaynlar [SMM paketlərinə](/paketler) daxildir.`,
    faq: [
      { q: 'Post dizaynının qiyməti nə qədərdir?', a: 'Sadə dizayn 15 AZN, qəliz dizayn 30 AZN-dir.' },
      { q: 'Dizaynlar mənim brend rənglərimdə olacaq?', a: 'Bəli. Brend rəngləriniz, loqonuz və şriftləriniz əsasında hazırlanır. Brend qaydalarınız yoxdursa, onları birlikdə müəyyən edirik.' },
      { q: 'Mətni kim yazır?', a: 'Post üzərindəki qısa mətni biz hazırlayırıq; istəsəniz, öz mətninizi də göndərə bilərsiniz.' },
    ],
  },

  'ai-suni-intellekt-video-hazirlanmasi': {
    metaTitle: 'AI Video Hazırlanması Bakıda | Süni İntellekt Reklam Videosu',
    metaDescription: 'Süni intellekt ilə reklam və sosial media videoları: AI animasiya, AI səsləndirmə, məhsul videoları. Sadə 40 AZN, qəliz 80 AZN.',
    body: `## AI video nədir?
AI video süni intellekt alətləri ilə hazırlanan videodur: animasiya, məhsulun fərqli mühitlərdə göstərilməsi, səsləndirmə və ya çəkilişi çətin olan səhnələr. Çəkiliş, məkan və aktyor lazım olmadan qısa müddətdə diqqətçəkən vizual əldə etmək imkanı verir.

## Harada istifadə olunur
- Məhsulun reklamı üçün qısa və effektli videolar
- Kampaniya və bayram təbrikləri
- Xidməti izah edən animasiyalar
- Reels və TikTok üçün fərqli, diqqət çəkən kontent

## Necə hazırlayırıq
1. Videonun məqsədini və mesajını müəyyən edirik.
2. Ssenari və vizual üslub hazırlanır.
3. AI alətləri ilə video yaradılır, montaj və brend elementləri əlavə olunur.
4. Sizin rəyinizə görə düzəlişlər edilir.

## Qiymət
Sadə AI video 40 AZN, qəliz AI video 80 AZN-dir. Standart, Premium və VIP [SMM paketlərinə](/paketler) aylıq AI videolar daxildir.`,
    faq: [
      { q: 'AI video nə qədərdir?', a: 'Sadə AI video 40 AZN, qəliz AI video 80 AZN-dir.' },
      { q: 'AI video real çəkilişi əvəz edə bilər?', a: 'Hər zaman yox. Məhsulun real görünüşü və insan faktoru vacib olanda real çəkiliş daha etibarlıdır. AI video isə kampaniya, animasiya və fərqli kontent üçün əla əlavədir.' },
      { q: 'AI videoda Azərbaycan dilində səsləndirmə olur?', a: 'Bəli, videoya Azərbaycan dilində mətn və səsləndirmə əlavə etmək mümkündür.' },
    ],
  },

  'brend-inkisafi': {
    metaTitle: 'Brend İnkişafı Bakıda | Loqo və Vizual Kimlik — Netra Marketing',
    metaDescription: 'Bakıda brend inkişafı: loqo, brend rəngləri, şriftlər, vizual üslub və brand book. Birdəfəlik ödəniş 100 AZN.',
    body: `## Brend nəyə lazımdır?
Brend müştərinin sizi rəqiblərdən ayırıb yadda saxlamasıdır. Eyni məhsulu satan onlarla səhifə arasında insan tanıdığı, etibar etdiyi və gözəl görünən brendi seçir. Güclü vizual kimlik reklamın da daha ucuz işləməsinə kömək edir, çünki insan sizi tez tanıyır.

## Xidmətə nə daxildir
- **Loqo dizaynı** və ya mövcud loqonun yenilənməsi
- **Brend rəng palitrası** və **şriftlər**
- **Vizual üslub:** post, story və reklam üçün əsas şablon istiqaməti
- **Brand book:** bütün qaydaların toplandığı sənəd, sonrakı dizaynerlər üçün də

## Nəticə
Brend inkişafından sonra sosial media səhifəniz, reklamlarınız və saytınız vahid görünüşə gəlir. Sosial media səhifələrinizin sıfırdan qurulması lazımdırsa, [Brend Quruculuğu Paketinə](/paketler) baxın.

## Qiymət
Brend inkişafı birdəfəlik 100 AZN-dir.`,
    faq: [
      { q: 'Brend inkişafının qiyməti nə qədərdir?', a: 'Birdəfəlik ödəniş — 100 AZN.' },
      { q: 'Loqom var, yenə də brend inkişafı lazımdır?', a: 'Loqo brendin yalnız bir hissəsidir. Rəng, şrift və vizual üslub qaydaları yoxdursa, səhifələriniz dağınıq görünə bilər. Mövcud loqonuz əsasında bu qaydaları hazırlayırıq.' },
      { q: 'Brand book nədir?', a: 'Brendinizin loqo, rəng, şrift və istifadə qaydalarının toplandığı sənəddir. Bununla hər dizayner sizin üslubunuzda iş görə bilir.' },
    ],
  },

  'veb-saytlarin-hazirlanmasi': {
    metaTitle: 'Veb Sayt Hazırlanması Bakıda | Sayt Sifarişi — Netra Marketing',
    metaDescription: 'Bakıda veb sayt hazırlanması: korporativ sayt, landing page, e-ticarət. Mobil uyğun, sürətli və SEO-ya hazır saytlar. Qiymətlər kataloqda.',
    body: `## Sosial media var, sayt niyə lazımdır?
Sayt sizin tam nəzarət etdiyiniz yeganə onlayn ünvandır. Google-da axtarışda çıxmaq, xidmət və qiymətləri ətraflı göstərmək, reklam üçün düzgün səhifə qurmaq və müştəriyə etibar vermək üçün sayt lazımdır. Instagram hesabı bloklana və ya alqoritm dəyişə bilər, sayt isə sizin qalır.

## Hansı saytları hazırlayırıq
- **Landing page:** bir xidmət və ya kampaniya üçün tək səhifəlik, reklama uyğun sayt
- **Korporativ sayt:** şirkət, xidmətlər, haqqımızda, əlaqə
- **E-ticarət saytı:** məhsul kataloqu, səbət və sifariş
- **Sahəyə xas saytlar:** restoran, klinika, təhsil mərkəzi, əmlak, tikinti

## Hər saytda olanlar
- Mobil telefonlara tam uyğunluq
- Sürətli açılma
- Əsas SEO quruluşu: başlıqlar, meta təsvirlər, sitemap
- WhatsApp və zəng düymələri, müraciət forması

## Qiymət və nümunələr
Hazır sayt nümunələri və qiymətlər [veb sayt kataloqumuzdadır](/kataloq). Sayt hazır olandan sonra Google-da görünməsi üçün [SEO və GEO xidmətimizdən](/xidmetlerimiz/seo-geo-xidmeti) istifadə edə bilərsiniz.`,
    faq: [
      { q: 'Sayt hazırlamaq neçəyə başa gəlir?', a: 'Qiymət saytın növündən asılıdır. Hazır nümunələr və qiymətlər veb sayt kataloqumuzda göstərilib.' },
      { q: 'Sayt mobil telefonda düzgün görünəcək?', a: 'Bəli, bütün saytlar mobil telefon, planşet və kompüter üçün uyğun hazırlanır.' },
      { q: 'Sayt Google-da çıxacaq?', a: 'Saytda əsas SEO quruluşu olur və Google-a təqdim edilir. Rəqabətli sorğularda yuxarı çıxmaq üçün isə ayrıca SEO işi lazımdır.' },
    ],
  },

  'google-ads-reklamlari': {
    metaTitle: 'Google Ads Reklamı Bakıda | Google Reklam Xidməti — Netra',
    metaDescription: 'Bakıda Google Ads xidməti: açar söz araşdırması, axtarış reklamları, kampaniya qurulması və optimallaşdırma. Aylıq 200 AZN.',
    body: `## Google Ads niyə fərqlidir?
Instagram reklamı insana marağına görə göstərilir. Google Ads isə insanın həmin anda axtardığı şeyə cavab verir: "Bakıda kondisioner təmiri", "diş implantı qiyməti", "ingilis dili kursu". Yəni reklam artıq almağa hazır olan insana göstərilir.

## Xidmətə nə daxildir
- **Açar söz araşdırması:** müştərilərinizin Google-da nə yazdığını müəyyən edirik
- **Kampaniyanın qurulması:** axtarış reklamları, reklam mətnləri, uzantılar (zəng, ünvan, link)
- **Mənfi açar sözlər:** lazımsız kliklərə pul xərclənməsinin qarşısını almaq
- **Konversiya izləmə:** zəng, WhatsApp və müraciətlərin ölçülməsi
- **Daimi optimallaşdırma və aylıq hesabat**

## Kimlər üçün ən uyğundur
Təmir, tibb, təhsil, hüquq, daşınmaz əmlak, avtomobil xidmətləri — insanların ehtiyac yarananda Google-da axtardığı bütün sahələr üçün.

## Qiymət
Google Ads-in idarə olunması aylıq 200 AZN-dir. Google-a ödənilən reklam büdcəsi ayrıca olur. Reklamın gəldiyi səhifə vacibdir; saytınız yoxdursa, [veb sayt hazırlanması](/xidmetlerimiz/veb-saytlarin-hazirlanmasi) ilə başlamağı tövsiyə edirik.`,
    faq: [
      { q: 'Google Ads xidməti nə qədərdir?', a: 'İdarəetmə aylıq 200 AZN-dir. Google-a ödənilən reklam büdcəsi ayrıca olur.' },
      { q: 'Google Ads üçün sayt mütləqdir?', a: 'Ən yaxşı nəticə üçün bəli — reklam insanı xidmətinizi izah edən səhifəyə aparmalıdır. Bəzi hallarda yalnız zəng reklamları ilə də başlamaq mümkündür.' },
      { q: 'Google Ads ilə SEO arasında fərq nədir?', a: 'Google Ads ödənişli reklamdır və dərhal nəticə verir, büdcə dayananda isə görünmə də dayanır. SEO pulsuz axtarış nəticələrində yuxarı çıxmaq üçündür, vaxt tələb edir, amma uzunmüddətli nəticə verir.' },
    ],
  },

  'youtube-reklamlari': {
    metaTitle: 'YouTube Reklamı Bakıda | YouTube Ads Xidməti — Netra Marketing',
    metaDescription: 'Bakıda YouTube reklam xidməti: video reklam kampaniyaları, auditoriya seçimi, remarketinq və hesabat. Aylıq 200 AZN.',
    body: `## YouTube reklamı nə vaxt işləyir?
YouTube reklamı brendi geniş auditoriyaya tanıtmaq, məhsulu video ilə izah etmək və saytınıza və ya səhifənizə gəlmiş insanlara yenidən göstərilmək (remarketinq) üçün əla vasitədir. Səs və görüntü birlikdə olduğu üçün mesaj yadda daha yaxşı qalır.

## Reklam formatları
- **Ötürülə bilən video reklamlar:** izləyici 5 saniyədən sonra keçə bilər; ödəniş əsasən izləməyə görədir
- **Qısa (bumper) reklamlar:** 6 saniyəlik, yadda qalan mesaj üçün
- **Remarketinq:** saytınıza girmiş və ya videolarınıza baxmış insanlara yenidən göstərilən reklamlar

## Xidmətə nə daxildir
- Kampaniya strategiyası və formatın seçimi
- Auditoriya: maraq, yaş, region və mövzu üzrə hədəfləmə
- Reklam videosu üçün tövsiyələr (ilk 5 saniyənin quruluşu)
- Optimizasiya və aylıq hesabat

## Qiymət
YouTube reklamının idarə olunması aylıq 200 AZN-dir; YouTube-a ödənilən reklam büdcəsi ayrıca olur. Reklam videosu lazımdırsa, [video çəkiliş](/xidmetlerimiz/professional-video-cekilis) və [AI video](/xidmetlerimiz/ai-suni-intellekt-video-hazirlanmasi) xidmətlərimizə baxın.`,
    faq: [
      { q: 'YouTube reklamının qiyməti nə qədərdir?', a: 'İdarəetmə aylıq 200 AZN-dir. YouTube-a ödənilən reklam büdcəsi ayrıca olur.' },
      { q: 'YouTube reklamı üçün kanal lazımdır?', a: 'Bəli, reklam videosu YouTube kanalına yüklənməlidir. Kanalınız yoxdursa, yaratmağa kömək edirik.' },
      { q: 'YouTube reklamı satış gətirir?', a: 'YouTube daha çox tanınma və remarketinq üçün güclüdür. Birbaşa satış üçün adətən Google axtarış və ya Instagram reklamları ilə birlikdə istifadə olunur.' },
    ],
  },

  'seo-geo-xidmeti': {
    metaTitle: 'SEO və GEO Xidməti Bakıda | Google və AI Axtarışında Görünün',
    metaDescription: 'Bakıda SEO xidməti: texniki SEO, açar söz araşdırması, məzmun və Google Biznes Profili. GEO ilə ChatGPT və Perplexity cavablarında görünün.',
    body: `## SEO nədir?
SEO (axtarış sistemi optimallaşdırması) saytınızın Google-da pulsuz axtarış nəticələrində yuxarı çıxması üçün görülən işdir. Müştəri "Bakıda diş klinikası" və ya "ofis mebeli qiyməti" yazanda birinci səhifədə görünən şirkətlər zənglərin böyük hissəsini alır. Reklamdan fərqli olaraq, SEO nəticəsi büdcə dayananda itmir.

## GEO nədir?
GEO (generativ axtarış optimallaşdırması) şirkətinizin ChatGPT, Perplexity, Gemini və Google-un AI cavablarında adının çəkilməsi üçün görülən işdir. İnsanlar getdikcə daha çox "Bakıda yaxşı SMM agentliyi hansıdır?" kimi sualları AI-dan soruşur. AI cavab verərkən aydın, strukturlu və etibarlı məlumatı olan saytlara üstünlük verir.

## Nə edirik
### 1. Texniki SEO auditi və düzəlişlər
- Saytın Google tərəfindən düzgün oxunması: indeksləmə, sitemap, robots.txt, canonical teqlər
- Sürət və mobil uyğunluq
- Strukturlu məlumat (schema): şirkət, xidmətlər, FAQ, məqalələr
- Dublikat və səhvən gizlədilmiş səhifələrin aşkarlanması

### 2. Açar söz araşdırması
- Müştərilərinizin Google-da həqiqətən nə yazdığını müəyyən edirik
- Hər səhifəni konkret axtarış niyyətinə uyğunlaşdırırıq: xidmət, qiymət, "necə", "nədir"

### 3. Məzmun
- Xidmət səhifələrinin genişləndirilməsi: qiymət, proses, FAQ
- Real suallara cavab verən bloq yazıları
- Səhifələr arasında düzgün daxili linklər

### 4. Yerli SEO
- Google Biznes Profilinin qurulması və optimallaşdırılması
- Ad, ünvan və telefonun bütün platformalarda eyni olması
- Real müştəri rəylərinin toplanması üçün tövsiyələr

### 5. GEO
- AI botları üçün açıq robots.txt və llms.txt
- Şirkət, xidmət və qiymətlər haqqında aydın, sitat gətirilə bilən məzmun
- AI cavablarında adınızın çəkilib-çəkilmədiyinin mütəmadi yoxlanması

## Necə işləyirik
1. **Audit:** saytınızın və Google Search Console məlumatlarının təhlili.
2. **Plan:** hansı problemlərin düzəldiləcəyi, hansı səhifələrin yaradılacağı.
3. **İcra:** texniki düzəlişlər, məzmun və yerli SEO.
4. **Hesabat:** mövqelər, göstərim və kliklər üzrə aylıq hesabat.

## Nəticə nə vaxt görünür?
SEO tez nəticə verən reklam deyil. Texniki düzəlişlərin təsiri bir neçə həftəyə, rəqabətli sorğularda möhkəm mövqe isə adətən bir neçə aya görünür. Bu müddətdə sürətli müraciət lazımdırsa, [Google Ads](/xidmetlerimiz/google-ads-reklamlari) ilə paralel başlamağı tövsiyə edirik.

## Qiymət
SEO işinin həcmi saytın vəziyyətindən, səhifə sayından və rəqabətdən asılıdır, ona görə qiymət fərdi hesablanır. Pulsuz konsultasiya üçün bizə yazın — saytınıza baxıb nə lazım olduğunu deyək. Saytınız yoxdursa, [veb sayt hazırlanması](/xidmetlerimiz/veb-saytlarin-hazirlanmasi) ilə başlayaq.`,
    faq: [
      { q: 'SEO xidmətinin qiyməti nə qədərdir?', a: 'Qiymət saytın vəziyyətindən, səhifə sayından və sahədəki rəqabətdən asılıdır və fərdi hesablanır. Pulsuz konsultasiyada saytınıza baxıb təklif veririk.' },
      { q: 'SEO nəticəsi nə vaxt görünür?', a: 'Texniki düzəlişlərin təsiri adətən bir neçə həftəyə, rəqabətli sorğularda möhkəm mövqe isə bir neçə aya görünür.' },
      { q: 'SEO ilə GEO arasında fərq nədir?', a: 'SEO Google axtarış nəticələrində yuxarı çıxmaq üçündür. GEO isə ChatGPT, Perplexity və Google AI cavablarında şirkətinizin adının çəkilməsi üçündür. İkisi bir-birini tamamlayır.' },
      { q: 'Google-da birinci yerə zəmanət verirsiniz?', a: 'Xeyr. Google-un qaydalarına görə heç kim konkret mövqeyə zəmanət verə bilməz. Biz Google-un tövsiyələrinə uyğun işləyir və nəticəni aylıq hesabatla göstəririk.' },
      { q: 'Saytım Wix, WordPress və ya başqa platformadadır, SEO etmək olar?', a: 'Bəli, SEO əksər platformalarda mümkündür. Platformanın imkanlarına görə iş planı fərqlənə bilər.' },
    ],
  },
};

/** Firestore-da olmayan, kodda saxlanılan yeni xidmətlər */
export const extraServices = [
  {
    id: 'seo-geo-xidmeti',
    slug: 'seo-geo-xidmeti',
    title: 'SEO və GEO Xidməti',
    description: 'Google axtarışında və ChatGPT kimi AI cavablarında şirkətinizin görünməsi.',
    content: 'Saytınızı Google-da pulsuz axtarış nəticələrində yuxarı çıxarır, şirkətinizin AI cavablarında da adının çəkilməsi üçün işləyirik.',
    price: 'Fərdi hesablanır — pulsuz konsultasiya',
    metaTitle: 'SEO və GEO Xidməti Bakıda | Netra Marketing',
    metaDescription: 'Bakıda SEO və GEO xidməti.',
    order: 99,
  },
];

/** Firestore xidmətlərini kod xidmətləri ilə birləşdirir (eyni slug-da Firestore qalib gəlir) */
export const mergeServices = (firestoreList = [], defaults = []) => {
  const bySlug = new Map();
  [...defaults, ...extraServices].forEach((s) => bySlug.set(s.slug, s));
  firestoreList.forEach((s) => s?.slug && bySlug.set(s.slug, { ...bySlug.get(s.slug), ...s }));
  return [...bySlug.values()];
};

/** Xidmət kartlarının linki: SMM xidməti öz əsas səhifəsinə aparır */
export const serviceHref = (slug) => (slug === 'sosial-media-idareciliyi' ? '/smm-xidmeti' : `/xidmetlerimiz/${slug}`);
