/**
 * Bloq SEO məzmunu (kodda saxlanılır).
 * - blogOverrides: Firestore-dakı qısa yazıların genişləndirilmiş versiyaları (slug ilə). Bu slug-larda
 *   kod versiyası Firestore-u əvəz edir; admin paneldə həmin yazını dəyişmək saytda görünməyəcək.
 * - newBlogPosts: yalnız kodda olan yeni yazılar.
 * Markdown: "## ", "### ", "- " siyahı (siyahıda **qalın**), "1. " nömrəli, [mətn](/daxili-link).
 */
import { defaultBlogPosts } from './blogData';

export const blogOverrides = {
  'smm-nedir-ve-ne-ucun-vacibdir': {
    title: 'SMM nədir və biznes üçün niyə vacibdir? (2026 bələdçisi)',
    metaTitle: 'SMM Nədir? Sosial Media Marketinqi — Tam Bələdçi 2026',
    metaDescription: 'SMM nədir, necə işləyir və biznesə nə verir? Kontent, target reklam, platformalar, xərclər və ən çox edilən səhvlər — Bakıdakı bizneslər üçün sadə dildə bələdçi.',
    summary: 'SMM-in nə olduğunu, necə işlədiyini, hansı platformada nə etmək lazım olduğunu və biznesə real olaraq nə verdiyini sadə dildə izah edirik.',
    readTime: '9 dəq',
    updated: '2026-12-12',
    content: `SMM (Social Media Marketing — sosial media marketinqi) biznesinizin Instagram, TikTok, Facebook və digər sosial şəbəkələrdə planlı şəkildə tanıdılması və satış üçün istifadə olunmasıdır. Sadə dillə: müştərinizin vaxt keçirdiyi yerdə görünmək, ona faydalı və maraqlı kontent göstərmək və bu marağı mesaj, zəng və sifarişə çevirmək.

Çox sahibkar SMM-i "gündə bir post paylaşmaq" kimi başa düşür. Əslində post paylaşmaq SMM-in ən kiçik hissəsidir. Əsas iş kimə satdığınızı müəyyən etmək, o insanın hansı suallarla qərar verdiyini anlamaq və hər paylaşımı bu suallardan birinə cavab kimi qurmaqdır.

## SMM nədən ibarətdir?
SMM bir-birini tamamlayan bir neçə hissədən ibarətdir:
- **Strategiya:** hədəf auditoriya, rəqiblər, mesaj və hansı platformada nə ediləcəyi.
- **Kontent planı:** aylıq plan — hansı gün hansı mövzu, hansı formatda (Reels, karusel, story) paylaşılacaq.
- **Kontent istehsalı:** video çəkiliş, montaj, post dizaynı, mətnlər.
- **Səhifənin idarəsi:** paylaşımlar, profilin optimallaşdırılması, highlight-lar, şərh və mesajların izlənməsi.
- **Target reklam:** pullu reklamla doğru insanlara çatmaq.
- **Analiz və hesabat:** nə işlədi, nə işləmədi, növbəti ay nə dəyişməlidir.

Bu hissələrdən biri zəif olanda bütöv sistem zəifləyir. Məsələn, gözəl kontent var, amma reklam yoxdursa, yeni auditoriyaya çatmaq çox yavaş olur. Reklam var, amma səhifə nizamsızdırsa, reklamdan gələn insan profilə baxıb yazmadan çıxır.

## SMM biznesə real olaraq nə verir?
### 1. Müştəri sizi tapır və tanıyır
Azərbaycanda alıcıların böyük hissəsi məhsul və ya xidmət seçməzdən əvvəl Instagram-a baxır. Səhifəniz yoxdursa və ya aylarla paylaşım edilməyibsə, müştəri sizinlə əlaqə saxlamadan rəqibinizə keçir.

### 2. Etibar yaranır
İnsanlar tanımadıqları şirkətdən almaqdan çəkinirlər. Komandanızı, iş prosesini, real müştəri rəylərini və nəticələri göstərən kontent bu etibarı yaradır. Bu, xüsusilə baha xidmətlərdə — təmir, tibb, təhsil, daşınmaz əmlak — həlledicidir.

### 3. Müraciət və satış gəlir
Düzgün qurulmuş target reklam və aydın çağırışlar ("qiymət üçün yazın", "pulsuz konsultasiya") səhifəni mesaj və sifariş gətirən alətə çevirir.

### 4. Reklam ucuzlaşır
Səhifəsi aktiv və etibarlı görünən biznesin reklamı daha yaxşı işləyir: insan reklamı görüb profilə keçəndə qərar vermək üçün lazım olan məlumatı tapır.

## Hansı platformada nə etmək lazımdır?
- **Instagram:** Azərbaycanda biznes üçün əsas platformadır. Reels ilə yeni auditoriyaya çatmaq, postlar və story ilə etibar qurmaq, Direct-də satışı bağlamaq.
- **TikTok:** qısa videolarla ən sürətli böyümə imkanı. Burada "reklam kimi" görünməyən, səmimi və maraqlı videolar işləyir.
- **Facebook:** orta və yuxarı yaş auditoriyası üçün, eləcə də reklam idarəsi üçün vacibdir — Instagram reklamları Meta Business üzərindən idarə olunur.
- **YouTube:** uzun izahlı videolar, təlimlər və axtarışdan gələn auditoriya üçün.

Kiçik və orta biznes üçün adətən Instagram və TikTok ilə başlamaq kifayətdir. Hər yerdə zəif olmaqdansa, bir-iki platformada güclü olmaq daha yaxşıdır.

## Hansı kontent işləyir?
2026-cı ildə Instagram alqoritmi əsasən üç şeyə baxır: insanlar videonu nə qədər izləyir, bəyənir və dostlarına göndərir. Bu səbəbdən aşağıdakı kontent növləri yaxşı nəticə verir:
- **Faydalı videolar:** müştərinin sualına cavab ("Diş implantı nə qədər davam edir?", "Divanı nə vaxt təmizlətmək lazımdır?").
- **Əvvəl və sonra:** təmir, təmizlik, gözəllik, dizayn kimi sahələrdə ən güclü sübutdur.
- **Kulis kontenti:** iş prosesi, komanda, istehsal.
- **Qiyməti açıq göstərən postlar:** "Qiymət Direct-də" yazmaq əvəzinə aydın qiymət çox vaxt daha çox müraciət gətirir.
- **Müştəri rəyləri və real nəticələr.**

## SMM-də ən çox edilən səhvlər
1. Plansız paylaşım — "bu gün nə paylaşaq?" sualı ilə işləmək.
2. Yalnız məhsul şəkilləri paylaşmaq, insan və proses göstərməmək.
3. Postun altındakı "Gücləndir" düyməsinə basıb bunu reklam saymaq.
4. Mesajlara gec cavab vermək — satış Direct-də itir.
5. Nəticəni ölçməmək: hansı kontentin müraciət gətirdiyini bilməmək.

Bu mövzunu daha ətraflı [reklam verirəm, niyə müştəri gəlmir?](/blog/reklam-verirem-niye-musteri-gelmir) yazımızda izah etmişik.

## SMM-i özünüz edə bilərsiniz, yoxsa mütəxəssis lazımdır?
Başlanğıcda sahibkar səhifəni özü idarə edə bilər. Amma biznes böyüdükcə strategiya, video çəkiliş, montaj, dizayn və reklam idarəsi ayrı-ayrı bacarıqlar tələb edir. Bir nəfərin bunların hamısını eyni səviyyədə etməsi çətindir. Seçimləri müqayisə etdiyimiz [SMM agentliyi, yoxsa öz SMM menecerin?](/blog/smm-agentliyi-yoxsa-oz-smm-menecer) yazısına baxa bilərsiniz.

## SMM xidmətinin qiyməti
Qiymət görülən işin həcmindən asılıdır: ayda neçə video, neçə dizayn, reklam idarəsi daxildirmi. Netra Marketing-də aylıq SMM paketləri 650 AZN-dən başlayır, yalnız reklamın idarə olunması isə aylıq 200 AZN-dir. Paketlərə nə daxil olduğunu [SMM xidməti](/smm-xidmeti) səhifəsində ətraflı görə bilərsiniz.

## Nəticə
SMM gözəl səhifə üçün yox, müştəri üçün edilir. Strategiya, mütəmadi kontent, düzgün reklam və nəticənin ölçülməsi bir yerə gələndə sosial media biznes üçün ən sərfəli müştəri mənbələrindən birinə çevrilir. Real nümunələrə [iş nümunələrimizdə](/real-is-numuneleri) baxa bilərsiniz.`,
    faq: [
      { q: 'SMM nədir?', a: 'SMM (sosial media marketinqi) biznesin Instagram, TikTok, Facebook kimi platformalarda planlı şəkildə tanıdılması və satış üçün istifadə olunmasıdır: strategiya, kontent, səhifənin idarəsi, target reklam və nəticənin təhlili.' },
      { q: 'SMM ilə target reklam eyni şeydir?', a: 'Xeyr. Target reklam SMM-in bir hissəsidir — pullu reklamla doğru auditoriyaya çatmaq. SMM isə kontent, səhifənin idarəsi və strategiya da daxil olmaqla bütöv sistemdir.' },
      { q: 'Kiçik biznesə SMM lazımdır?', a: 'Bəli. Kiçik biznes üçün sosial media ən ucuz müştəri mənbələrindən biridir. Başlamaq üçün bir-iki platformada mütəmadi və düzgün kontent kifayətdir.' },
      { q: 'SMM nəticəsi nə vaxt görünür?', a: 'Target reklamdan ilk müraciətlər qısa müddətdə gələ bilər. Səhifənin orqanik böyüməsi və brendin tanınması isə adətən bir neçə ay mütəmadi işlə formalaşır.' },
    ],
  },

  'seo-nedir-ve-biznes-ucun-niye-vacibdir': {
    title: 'SEO nədir və biznesiniz üçün niyə vacibdir? (2026 bələdçisi)',
    metaTitle: 'SEO Nədir? Google-da Yuxarı Çıxmaq üçün Bələdçi 2026',
    metaDescription: 'SEO nədir, Google saytları necə sıralayır və biznesiniz necə yuxarı çıxa bilər? Texniki SEO, məzmun, yerli SEO, GEO və ən çox edilən səhvlər — sadə dildə.',
    summary: 'SEO-nun nə olduğunu, Google-un saytları necə sıraladığını və Bakıdakı bir biznesin axtarışda yuxarı çıxmaq üçün nə etməli olduğunu addım-addım izah edirik.',
    readTime: '9 dəq',
    updated: '2026-12-12',
    content: `SEO (Search Engine Optimization — axtarış sistemi optimallaşdırması) saytınızın Google-da pulsuz axtarış nəticələrində yuxarı çıxması üçün görülən işdir. Müştəri "Bakıda divan təmizliyi" və ya "SMM paketləri qiymət" yazanda ilk səhifədə görünən şirkətlər zənglərin və müraciətlərin böyük hissəsini alır. İkinci səhifəyə isə çox az adam keçir.

Reklamdan fərqli olaraq, SEO nəticəsi büdcə dayananda itmir. Ona görə SEO uzunmüddətli və ən sərfəli müştəri mənbələrindən biri hesab olunur.

## Google saytları necə sıralayır?
Google hər axtarış üçün yüzlərlə siqnala baxır, amma onları üç əsas suala bölmək olar:
1. Google saytınızı görə və başa düşə bilirmi? (texniki SEO)
2. Səhifəniz axtaran insanın sualına ən yaxşı cavabı verirmi? (məzmun)
3. Saytınıza etibar etmək olarmı? (nüfuz, linklər, rəylər)

## 1. Texniki SEO
Texniki SEO saytın Google tərəfindən düzgün oxunması üçündür. Ən vacib məsələlər:
- **İndeksləmə:** səhifələr Google-un bazasına düşürmü? Bunu Google Search Console-da görmək olar.
- **Sitemap və robots.txt:** Google-a hansı səhifələri oxumalı olduğunu göstərir.
- **Canonical teqlər:** eyni məzmunun bir neçə ünvanda olmasının qarşısını alır. Səhv canonical bütün alt səhifələrin indeksdən çıxmasına səbəb ola bilər.
- **Sürət və mobil uyğunluq:** yavaş açılan sayt həm Google, həm də ziyarətçi üçün pisdir.
- **Strukturlu məlumat (schema):** şirkət, xidmət, qiymət və suallar haqqında məlumatı Google-a aydın formada verir.

## 2. Məzmun
Google-un məqsədi axtaran insana ən faydalı cavabı göstərməkdir. Ona görə:
- Hər səhifə konkret bir axtarışa cavab verməlidir: məsələn, "SMM xidməti" və "SMM nədir" fərqli axtarışlardır və fərqli səhifə tələb edir.
- Mətn qısa və ümumi deyil, ətraflı və praktik olmalıdır: qiymət, proses, nümunə, suallar.
- Başlıqlar (H1, H2) mövzunu aydın göstərməlidir.
- Səhifələr bir-birinə link verməlidir: bloq yazısı müvafiq xidmət səhifəsinə aparmalıdır.

## 3. Yerli SEO
Bakıda xidmət göstərən biznes üçün yerli SEO çox vacibdir. "Yaxınlıqda", "Bakıda" kimi axtarışlarda Google xəritəsində görünmək üçün:
- Google Biznes Profili yaradılmalı və tam doldurulmalıdır.
- Şirkətin adı, ünvanı və telefonu hər yerdə eyni yazılmalıdır.
- Real müştərilərdən rəy toplanmalıdır.

Bu mövzunu [yerli SEO və Google Biznes Profili](/blog/local-seo-ve-google-my-business-qeydiyyati) yazısında ətraflı izah etmişik.

## 4. Nüfuz və linklər
Başqa etibarlı saytlar sizə link verəndə Google bunu "bu sayta etibar etmək olar" siqnalı kimi qəbul edir. Kiçik biznes üçün ən real yollar: tərəfdaş saytlar, sahə kataloqları, mediada məqalələr və müştərilər üçün hazırladığınız işlərdən gələn linklər.

## GEO: süni intellekt axtarışı
2026-cı ildə insanlar getdikcə daha çox ChatGPT, Perplexity və Google-un AI cavablarından istifadə edir. GEO (generativ axtarış optimallaşdırması) şirkətinizin bu cavablarda adının çəkilməsi üçün görülən işdir. AI aydın, strukturlu və etibarlı məlumatı olan saytlara üstünlük verir — yaxşı SEO GEO-nun da təməlidir.

## SEO-da ən çox edilən səhvlər
1. Saytda gizli mətn və ya açar söz doldurmaq — Google bunu cəzalandırır.
2. Bütün səhifələrdə eyni başlıq və təsvir istifadə etmək.
3. 150–200 sözlük ümumi mətnlərlə yuxarı çıxmağı gözləmək.
4. Saytın indeksləmə problemlərini yoxlamamaq.
5. Nəticəni bir həftəyə gözləmək və sonra dayanmaq.

## SEO nə vaxt nəticə verir?
Texniki düzəlişlərin təsiri adətən bir neçə həftəyə görünür. Rəqabətli sorğularda möhkəm mövqe isə bir neçə ay mütəmadi iş tələb edir. Bu müddətdə dərhal müraciət lazımdırsa, [Google Ads](/xidmetlerimiz/google-ads-reklamlari) ilə paralel başlamaq məntiqlidir.

## Nəticə
SEO saytınızı müştərinin axtardığı anda onun qarşısına çıxarır. Texniki baza, faydalı məzmun və etibar birlikdə qurulanda sayt hər ay daha çox pulsuz müraciət gətirir. Saytınızın vəziyyətini öyrənmək istəyirsinizsə, [SEO və GEO xidmətimizə](/xidmetlerimiz/seo-geo-xidmeti) baxın.`,
    faq: [
      { q: 'SEO nədir?', a: 'SEO saytın Google-da pulsuz axtarış nəticələrində yuxarı çıxması üçün görülən texniki, məzmun və nüfuz işləridir.' },
      { q: 'SEO ilə Google Ads arasında fərq nədir?', a: 'Google Ads ödənişli reklamdır və dərhal nəticə verir, büdcə dayananda görünmə də dayanır. SEO pulsuz nəticələrdə yuxarı çıxmaq üçündür, vaxt tələb edir, amma uzunmüddətli nəticə verir.' },
      { q: 'SEO-nun nəticəsi nə vaxt görünür?', a: 'Texniki düzəlişlər bir neçə həftəyə, rəqabətli sorğularda möhkəm mövqe isə adətən bir neçə aya görünür.' },
      { q: 'Kiçik biznes üçün SEO lazımdır?', a: 'Bəli, xüsusilə yerli SEO. Google Biznes Profili və müştərinin real suallarına cavab verən bir neçə yaxşı səhifə kiçik biznesə belə mütəmadi müraciət gətirə bilər.' },
    ],
  },

  'instagram-reklami-nece-verilir-tam-beledci': {
    title: 'Instagram reklamı necə verilir? Addım-addım tam bələdçi (2026)',
    metaTitle: 'Instagram Reklamı Necə Verilir? Addım-addım Bələdçi 2026',
    metaDescription: 'Instagram reklamını necə vermək olar: Meta Business hesabı, Ads Manager, kampaniya məqsədi, auditoriya, reklam mətni və büdcə. "Gücləndir" düyməsindən niyə çəkinmək lazımdır.',
    summary: 'Instagram reklamını düzgün qurmaq üçün lazım olan hər şey: hesabların qurulması, kampaniya məqsədi, auditoriya, kreativ, büdcə və nəticənin ölçülməsi.',
    readTime: '10 dəq',
    updated: '2026-12-12',
    content: `Instagram reklamı biznesinizi seçdiyiniz insanlara — yaşa, şəhərə, maraqlara və davranışa görə — göstərməyin ən sürətli yoludur. Amma düzgün qurulmayan reklam pulu tez yandırır və heç bir mesaj gətirmir. Bu bələdçidə Instagram reklamını addım-addım necə qurmaq lazım olduğunu izah edirik.

## "Gücləndir" düyməsi ilə Ads Manager arasında fərq
Postun altındakı "Gücləndir" (Boost) düyməsi ən asan yoldur, amma ən zəif nəticəni verir:
- Kampaniya məqsədi seçimi məhduddur.
- Auditoriyanı dəqiq qurmaq və test etmək çətindir.
- A/B test, remarketinq və ətraflı ölçmə imkanları azdır.

Ciddi nəticə üçün reklam Meta Ads Manager-dən qurulmalıdır.

## Addım 1. Hesabları hazırlayın
1. Instagram hesabınızı peşəkar (biznes) hesaba çevirin.
2. Facebook biznes səhifəsi yaradın və Instagram-ı ona bağlayın.
3. Meta Business Suite-də biznes portfeli və reklam hesabı açın.
4. Reklam hesabına ödəniş kartını əlavə edin — reklam büdcəsi birbaşa bu kartdan çıxılır.

## Addım 2. Kampaniya məqsədini seçin
Ads Manager-də ilk sual məqsəddir. Ən çox istifadə olunanlar:
- **Mesajlar (Engagement → Messages):** reklama basan insan birbaşa Direct-ə və ya WhatsApp-a yazır. Xidmət bizneslərinin çoxu üçün ən uyğun seçimdir.
- **Müraciətlər (Leads):** insan reklamın içində ad və telefonunu qoyur.
- **Trafik:** sayta və ya profilə keçid.
- **Satış:** sayt üzərindən satış edən bizneslər üçün, Meta Pixel quraşdırılmalıdır.
- **Tanınma:** brendi geniş auditoriyaya göstərmək.

Məqsədi səhv seçmək ən çox edilən səhvdir: mesaj istəyən biznes "tanınma" seçəndə reklam çox insana göstərilir, amma yazan olmur.

## Addım 3. Auditoriyanı qurun
- **Məkan:** Bakı, Abşeron və ya bütün Azərbaycan — xidmət göstərdiyiniz ərazi.
- **Yaş və cins:** real müştərinizə uyğun.
- **Maraqlar və davranış:** məsələn, ev əşyaları, gözəllik, təhsil.
- **Xüsusi auditoriyalar:** səhifənizlə əlaqə qurmuş insanlar, saytınıza girənlər (remarketinq).
- **Oxşar auditoriya (Lookalike):** mövcud müştərilərinizə bənzəyən insanlar.

Başlanğıcda auditoriyanı həddindən artıq daraltmamaq yaxşıdır — Meta alqoritmi kifayət qədər geniş auditoriyada daha yaxşı öyrənir.

## Addım 4. Kreativ və mətni hazırlayın
Reklamın uğurunun böyük hissəsi kreativdən asılıdır:
- **İlk 3 saniyə:** video problemlə və ya diqqət çəkən sualla başlamalıdır.
- **Şaquli format (9:16):** Reels və Stories üçün.
- **Aydın təklif:** nə satırsınız, qiymət nədir, niyə indi yazmaq lazımdır.
- **Çağırış:** "Qiymət üçün yazın", "Pulsuz konsultasiya".
- **Ekranda yazı:** insanların çoxu videonu səssiz izləyir.

Bir neçə fərqli kreativ hazırlayıb test etmək tək bir "mükəmməl" reklamdan daha yaxşı nəticə verir.

## Addım 5. Büdcə və müddət
Kiçik büdcə ilə başlayıb ilk günlərin nəticəsinə baxmaq, sonra işləyən reklamın büdcəsini artırmaq ən sağlam yanaşmadır. Reklamın neçəyə başa gəldiyini ətraflı [Instagram reklamı qiyməti](/blog/instagram-reklami-qiymeti-2026) yazısında izah etmişik.

## Addım 6. Nəticəni ölçün və optimallaşdırın
Bəyənmə sayı əsas göstərici deyil. Baxmaq lazım olanlar:
- Neçə mesaj və ya müraciət gəldi?
- Bir müraciət neçəyə başa gəldi?
- Hansı kreativ və auditoriya daha ucuz nəticə verdi?

Baha işləyən reklamı dayandırıb büdcəni işləyənə köçürmək lazımdır. Bu, gündəlik izləmə tələb edir.

## Ən çox edilən səhvlər
1. "Gücləndir" düyməsindən istifadə etmək.
2. Səhv kampaniya məqsədi seçmək.
3. Yalnız bir kreativlə işləmək və test etməmək.
4. Reklamdan gələn mesajlara gec cavab vermək.
5. Səhifəni hazırlamadan reklama başlamaq — insan profilə baxıb etibar etmir.

## Nəticə
Instagram reklamı düzgün qurulanda biznes üçün ən sürətli müştəri mənbəyidir. Məqsəd, auditoriya, kreativ və gündəlik optimallaşdırma bir yerə gəlməlidir. Bunu özünüz etmək istəmirsinizsə, [Instagram və Facebook reklamı xidmətimizdən](/xidmetlerimiz/instagram-ve-facebook-reklamlari) istifadə edə bilərsiniz — idarəetmə aylıq 200 AZN-dir.`,
    faq: [
      { q: 'Instagram reklamı üçün Facebook səhifəsi lazımdır?', a: 'Bəli. Instagram reklamı Meta Ads Manager üzərindən verilir və bunun üçün Facebook biznes səhifəsi və Meta reklam hesabı lazımdır.' },
      { q: '"Gücləndir" düyməsi ilə reklam vermək olmaz?', a: 'Olar, amma imkanlar məhduddur: məqsəd, auditoriya və test seçimləri azdır. Ciddi nəticə üçün Ads Manager tövsiyə olunur.' },
      { q: 'Instagram reklamı üçün hansı məqsəd seçilməlidir?', a: 'Xidmət bizneslərinin çoxu üçün "Mesajlar" məqsədi ən uyğundur — reklama basan insan birbaşa Direct-ə və ya WhatsApp-a yazır.' },
      { q: 'Reklam büdcəsi necə ödənilir?', a: 'Reklam büdcəsi Meta reklam hesabına əlavə etdiyiniz bank kartından birbaşa ödənilir.' },
    ],
  },

  'performans-marketinq-ve-hedefli-reklamlar': {
    title: 'Performans marketinq nədir? Ödədiyiniz hər manatın nəticəsini ölçmək',
    metaTitle: 'Performans Marketinq Nədir? CPA, CPL, ROAS — Sadə İzah',
    metaDescription: 'Performans marketinq nədir, adi reklamdan nə ilə fərqlənir? CPL, CPA, ROAS göstəriciləri, kanallar, ölçmə alətləri və Bakıdakı bizneslər üçün necə başlamaq lazım olduğu.',
    summary: 'Performans marketinqin nə olduğunu, hansı göstəricilərlə ölçüldüyünü və biznesinizdə necə tətbiq etmək lazım olduğunu sadə dildə izah edirik.',
    readTime: '8 dəq',
    updated: '2026-12-12',
    content: `Performans marketinq nəticəyə görə ölçülən və idarə olunan marketinqdir. Burada sual "reklamımızı neçə nəfər gördü?" deyil, "reklama xərclədiyimiz pul bizə neçə müraciət, neçə satış və nə qədər gəlir gətirdi?"dir.

Adi reklamda büdcə xərclənir və nəticə təxmini qiymətləndirilir. Performans marketinqdə isə hər kampaniya konkret məqsədə bağlanır, nəticə ölçülür və büdcə işləyən kanala köçürülür.

## Performans marketinq ilə brend reklamı arasındakı fərq
- **Brend reklamı:** tanınma yaratmaq üçündür. Nəticəsi uzun müddətdə görünür və birbaşa ölçmək çətindir.
- **Performans marketinq:** konkret hərəkət üçündür — mesaj, zəng, müraciət, satış. Nəticəsi günlər ərzində görünür və rəqəmlə ölçülür.

Ən yaxşı nəticə ikisinin birlikdə işlədiyi zaman alınır: tanınan brendin performans reklamı daha ucuz başa gəlir.

## Əsas göstəricilər
Performans marketinqdə bir neçə qısaltma tez-tez işlədilir:
- **CPM:** reklamın 1000 dəfə göstərilməsinin qiyməti.
- **CTR:** reklamı görənlərin neçə faizinin basdığı.
- **CPC:** bir kliklə gələn ziyarətçinin qiyməti.
- **CPL:** bir müraciətin (lead) qiyməti — mesaj, zəng, forma.
- **CPA:** bir hədəf hərəkətin (məsələn, satışın) qiyməti.
- **ROAS:** reklama xərclənən hər manatın gətirdiyi gəlir.

Xidmət biznesləri üçün ən vacib göstərici adətən CPL-dir: bir müraciət neçəyə başa gəlir və o müraciətlərin neçəsi satışa çevrilir.

## Hansı kanallar istifadə olunur?
- **Instagram və Facebook reklamı:** Azərbaycanda ən geniş yayılmış kanal. Mesaj və müraciət məqsədli kampaniyalar burada yaxşı işləyir. Ətraflı: [Instagram reklamı necə verilir](/blog/instagram-reklami-nece-verilir-tam-beledci).
- **Google Ads:** insan artıq axtarır — "Bakıda kondisioner təmiri", "SMM agentliyi". Alış niyyəti yüksək olan müştərilər üçün güclü kanaldır.
- **TikTok reklamı:** gənc auditoriya və qısa video üçün.
- **Remarketinq:** saytınıza girən və ya səhifənizlə əlaqə quran, amma hələ almayan insanlara yenidən göstərilən reklam. Bunun üçün [Meta Pixel](/blog/meta-pixel-nedir-ve-remarketing-sirlari) lazımdır.

## Nəticəni necə ölçmək olar?
Ölçmək mümkün olmayan şeyi idarə etmək olmaz. Ona görə performans marketinq ölçmə sistemi ilə başlayır:
1. Meta Pixel və ya Conversions API — saytda baş verən hərəkətləri reklam sisteminə ötürür.
2. Google Analytics — saytdakı davranışı və mənbələri göstərir.
3. Müraciətlərin uçotu — gələn mesajların harada qeyd edildiyi və hansının satışa çevrildiyi.
4. Mütəmadi hesabat — həftəlik və ya aylıq: xərc, müraciət, müraciətin qiyməti, satış.

Sadə bir cədvəl belə çox şeyi dəyişir: hansı reklamdan gələn müraciətin satışa çevrildiyini bilən biznes büdcəsini daha düzgün bölür.

## Performans marketinq necə qurulur?
1. **Məqsəd:** ayda neçə müraciət və ya satış lazımdır?
2. **İqtisadiyyat:** bir satış sizə nə qədər qazanc gətirir? Bir müraciətə maksimum nə qədər ödəyə bilərsiniz?
3. **Kanal seçimi:** müştəriniz harada axtarır və vaxt keçirir?
4. **Kreativ və təklif:** reklamda aydın fayda və çağırış.
5. **Test:** bir neçə kreativ, auditoriya və təklif paralel yoxlanılır.
6. **Optimallaşdırma:** baha işləyən dayandırılır, ucuz nəticə verənin büdcəsi artırılır.

## Ən çox edilən səhvlər
- Bəyənmə və baxış sayını əsas nəticə saymaq.
- Ölçmə qurmadan reklama başlamaq.
- Müraciətin satışa çevrilib-çevrilmədiyini izləməmək.
- Bir kanala bağlı qalmaq və alternativləri test etməmək.
- Nəticəni bir neçə günə qiymətləndirib dayanmaq.

## Nəticə
Performans marketinq reklamı xərcdən investisiyaya çevirir: hər manatın nə gətirdiyini bilirsiniz və büdcəni ona görə idarə edirsiniz. Reklamlarınızı bu yanaşma ilə qurmaq istəyirsinizsə, [Instagram və Facebook reklamı](/xidmetlerimiz/instagram-ve-facebook-reklamlari) və [Google Ads](/xidmetlerimiz/google-ads-reklamlari) xidmətlərimizə baxın.`,
    faq: [
      { q: 'Performans marketinq nədir?', a: 'Performans marketinq nəticəyə görə ölçülən marketinqdir: reklam konkret hərəkət — mesaj, müraciət və ya satış — üçün qurulur və hər nəticənin neçəyə başa gəldiyi izlənir.' },
      { q: 'CPL və CPA arasında fərq nədir?', a: 'CPL bir müraciətin (mesaj, zəng, forma) qiymətidir. CPA isə seçilmiş hədəf hərəkətin, məsələn satışın qiymətidir.' },
      { q: 'ROAS nədir?', a: 'ROAS reklama xərclənən hər manatın nə qədər gəlir gətirdiyini göstərir. Məsələn, 100 AZN reklamdan 400 AZN gəlir gəlibsə, ROAS 4-dür.' },
      { q: 'Kiçik biznes performans marketinqdən istifadə edə bilər?', a: 'Bəli. Kiçik büdcə ilə də müraciətlərin sayını və qiymətini izləmək, işləyən reklama büdcəni yönəltmək mümkündür.' },
    ],
  },

  'local-seo-ve-google-my-business-qeydiyyati': {
    title: 'Google Biznes Profili necə açılır? Xəritədə görünmək üçün tam bələdçi',
    metaTitle: 'Google Biznes Profili Necə Açılır? Yerli SEO Bələdçisi',
    metaDescription: 'Google Biznes Profilini (Google My Business) necə açmaq, təsdiqləmək və doldurmaq olar? "Yaxınlıqda" axtarışlarda və Google Xəritədə yuxarı çıxmaq üçün addımlar.',
    summary: 'Google Biznes Profilinin necə açıldığını, təsdiqləndiyini və Bakıda yerli axtarışlarda yuxarı çıxmaq üçün necə doldurulmalı olduğunu addım-addım izah edirik.',
    readTime: '8 dəq',
    updated: '2026-12-12',
    content: `Müştəri telefonda "yaxınlıqda diş həkimi", "Bakıda avtoservis" və ya "kafe Nərimanov" yazanda Google ilk olaraq xəritə və bir neçə şirkət göstərir. Bu siyahıya düşmək üçün Google Biznes Profili (əvvəlki adı Google My Business) lazımdır. Pulsuzdur və yerli biznes üçün ən sərfəli müştəri mənbələrindən biridir.

## Google Biznes Profili nə verir?
- Google Axtarış və Google Xəritədə şirkətinizin kartı görünür.
- Müştəri bir toxunuşla zəng edir, yol tapır, sayta keçir.
- İş saatları, şəkillər, xidmətlər və rəylər bir yerdə göstərilir.
- Profilə neçə nəfərin baxdığını, zəng etdiyini və yol soruşduğunu görürsünüz.

## Addım 1. Profili yaradın
1. Google hesabınızla Google Biznes Profili səhifəsinə daxil olun.
2. Şirkətin adını yazın — reklam sözləri əlavə etmədən, real adı ilə.
3. Əsas kateqoriyanı seçin. Bu, ən vacib seçimlərdən biridir: "Marketinq agentliyi", "Diş klinikası", "Təmizlik xidməti" kimi.
4. Müştərilər sizə gəlirsə, ünvanı əlavə edin. Siz müştəriyə gedirsinizsə (məsələn, təmizlik, təmir), ünvanı gizlədib xidmət ərazisini göstərə bilərsiniz.
5. Telefon nömrəsini və saytı əlavə edin.

## Addım 2. Təsdiqləyin
Profil təsdiqlənməyənə qədər tam görünmür. Google təsdiq üsulunu biznesə görə özü təklif edir: video, telefon, SMS, e-poçt və ya başqa üsul. Video təsdiqdə adətən iş yerini, lövhəni və biznesin sizə aid olduğunu göstərən sənəd və ya avadanlığı çəkmək lazımdır. Təsdiq bir neçə gün çəkə bilər.

## Addım 3. Profili tam doldurun
Google daha tam profilə daha çox etibar edir:
- **Əlavə kateqoriyalar:** göstərdiyiniz digər xidmətlər.
- **İş saatları:** bayram günləri də daxil olmaqla.
- **Xidmətlər və qiymətlər:** hər xidmət üçün qısa təsvir.
- **Təsvir:** biznesiniz nə edir, kimə xidmət göstərir, harada işləyir.
- **Şəkillər:** fasad, interyer, komanda, real işlər. Stok şəkillər yox, öz şəkilləriniz.
- **Məhsullar və təkliflər:** mövcud kampaniyalar.

## Addım 4. Rəy toplayın
Rəylər yerli sıralamaya və müştərinin qərarına birbaşa təsir edir:
- Razı qalan müştərilərdən rəy istəyin — xidmətdən dərhal sonra, birbaşa link göndərərək.
- Hər rəyə, mənfi rəy də daxil olmaqla, nəzakətli cavab verin.
- Saxta rəy yazmayın və pul qarşılığı rəy almayın: Google bunu aşkarlayır və profili cəzalandıra bilər.

## Addım 5. Mütəmadi yeniləyin
Profilə yeniliklər (post), yeni şəkillər əlavə etmək və suallara cavab vermək onu aktiv saxlayır. Ayda bir neçə yenilik kifayətdir.

## Yerli sıralamaya nə təsir edir?
Google yerli nəticələri əsasən üç faktora görə sıralayır:
- **Uyğunluq:** profiliniz axtarışa nə qədər uyğundur — kateqoriya, xidmətlər, təsvir.
- **Məsafə:** axtaran insanın sizə nə qədər yaxın olduğu.
- **Tanınma:** rəylər, saytınızın gücü, internetdə şirkətiniz haqqında məlumat.

Ona görə yerli SEO təkcə profillə bitmir: saytınızda da şirkətin adı, ünvanı və telefonu eyni formada yazılmalı, hər xidmət üçün ayrıca səhifə olmalıdır. Bu barədə [SEO nədir](/blog/seo-nedir-ve-biznes-ucun-niye-vacibdir) yazısında ətraflı danışmışıq.

## Ən çox edilən səhvlər
- Şirkət adına açar sözlər əlavə etmək ("X Klinika — ən ucuz diş müalicəsi Bakı").
- Səhv və ya çox ümumi kateqoriya seçmək.
- Fərqli yerlərdə fərqli telefon və ünvan yazmaq.
- Rəylərə cavab verməmək.
- Profili açıb bir də heç vaxt yeniləməmək.

## Nəticə
Google Biznes Profili yerli biznes üçün pulsuz, amma çox güclü alətdir. Düzgün kateqoriya, tam məlumat, real şəkillər və mütəmadi rəylərlə xəritədə görünmək və zəng almaq mümkündür. Profilin qurulması və saytınızın yerli SEO-su üçün [SEO və GEO xidmətimizə](/xidmetlerimiz/seo-geo-xidmeti) baxın.`,
    faq: [
      { q: 'Google Biznes Profili pulsuzdur?', a: 'Bəli, Google Biznes Profilini açmaq və idarə etmək pulsuzdur.' },
      { q: 'Ofisim yoxdursa, profil aça bilərəm?', a: 'Bəli. Müştəriyə gedən bizneslər ünvanı gizlədib xidmət göstərdikləri ərazini qeyd edə bilərlər.' },
      { q: 'Profil nə vaxt xəritədə görünür?', a: 'Profil təsdiqləndikdən sonra görünməyə başlayır. Təsdiq üsulu biznesə görə dəyişir və bir neçə gün çəkə bilər.' },
      { q: 'Xəritədə yuxarı çıxmaq üçün nə vacibdir?', a: 'Düzgün kateqoriya, tam doldurulmuş profil, real şəkillər, mütəmadi rəylər və onlara cavablar, həmçinin saytda eyni ad, ünvan və telefon.' },
    ],
  },

  'instagram-izleyici-artirmaq-orqanik-yollar': {
    title: 'Instagram-da izləyici necə artırılır? Pulsuz və real üsullar (2026)',
    metaTitle: 'Instagram İzləyici Artırmaq — 2026-da İşləyən Real Üsullar',
    metaDescription: 'Instagram-da izləyicini necə artırmaq olar? Reels, profil, paylaşım planı, əməkdaşlıqlar və reklam. Niyə izləyici almaq səhifənizə zərər verir — biznes səhifələri üçün bələdçi.',
    summary: 'Instagram-da real izləyici artırmağın işləyən yollarını — profil, Reels, kontent planı, əməkdaşlıqlar və reklam — və izləyici almağın niyə zərərli olduğunu izah edirik.',
    readTime: '8 dəq',
    updated: '2026-12-12',
    content: `"Instagram-da izləyici necə artırılır?" sualı ilə tez-tez qarşılaşırıq. Cavabdan əvvəl bir vacib məqam: biznes üçün məqsəd izləyici sayı deyil, sizdən alacaq insanların sayıdır. Min nəfər real və maraqlı izləyici on min saxta izləyicidən daha çox satış gətirir.

## Niyə izləyici almaq olmaz?
Saxta izləyicilər bəyənmir, izləmir, şərh yazmır və heç nə almır. Amma alqoritm postlarınızı onlara da göstərir. Nəticədə paylaşımların əlaqə faizi düşür və Instagram real insanlara daha az göstərir. Üstəlik, belə hesablar vaxtaşırı silinir. Yəni izləyici almaq səhifəni zəiflədir.

## 1. Profili hazırlayın
Profilinizə gələn insan 3-5 saniyədə qərar verir: izləsinmi?
- **Ad sahəsi:** şirkət adı ilə yanaşı nə etdiyinizi də yazın — "Netra | SMM agentliyi Bakı" kimi. Bu sahə Instagram axtarışında nəzərə alınır.
- **Bio:** kimə, nə təklif edirsiniz və niyə sizi izləmək lazımdır. Sonda aydın çağırış.
- **Highlight-lar:** qiymətlər, rəylər, işlər, ünvan.
- **Sabitlənmiş postlar:** ən güclü 3 paylaşım — kim olduğunuz, nəticələriniz, necə sifariş vermək olar.

## 2. Reels-ə üstünlük verin
Yeni insanlara çatmağın ən güclü yolu Reels-dir. Instagram Reels-i sizi izləməyən insanlara da göstərir. İşləyən Reels-in xüsusiyyətləri:
- İlk 1-2 saniyədə diqqət çəkən sual və ya görüntü.
- Qısa və bir mövzuya fokuslanmış.
- Ekranda yazı (çox insan səssiz izləyir).
- İzləyicinin saxlamaq və ya dostuna göndərmək istəyəcəyi faydalı məlumat.

Instagram alqoritmində göndərmələr (share) və saxlamalar xüsusilə güclü siqnaldır. "Bunu dostuna göndər" dediyiniz kontent daha çox yayılır.

## 3. Kontent planı ilə işləyin
Mütəmadilik təsadüfi viral videodan daha vacibdir. Həftəlik plan nümunəsi:
- 3-4 Reels (faydalı məsləhət, əvvəl/sonra, kulis).
- 1-2 karusel (addım-addım izah, siyahı).
- Hər gün story (gündəlik iş, sorğular, suallar).

Mövzuları müştərilərinizin real suallarından götürün: Direct-də nə soruşurlar, o videonuzdur.

## 4. Auditoriya ilə ünsiyyət
- Şərhlərə və mesajlara tez cavab verin.
- Story-də sorğu, sual qutusu və testlərdən istifadə edin.
- Sahənizdəki digər səhifələrdə mənalı şərhlər yazın.

## 5. Əməkdaşlıqlar
- **Collab postlar:** başqa səhifə ilə birgə paylaşım hər iki auditoriyaya göstərilir.
- **Bloqerlər:** sahənizə uyğun kiçik və orta bloqerlər çox vaxt daha səmimi və sərfəli nəticə verir. Ətraflı: [influencer marketinq](/blog/influencer-marketinq-nedir-azerbaycanda-bloqerle-reklam).
- **Tərəfdaş bizneslər:** eyni auditoriyaya xidmət edən, amma rəqib olmayan şirkətlər.

## 6. Reklamla sürətləndirin
Orqanik böyümə vaxt aparır. Reklamla ən yaxşı Reels-lərinizi hədəf auditoriyaya göstərmək izləyici və müraciət axınını sürətləndirir. Burada vacib olan izləyici "almaq" deyil, real potensial müştərilərə kontent göstərməkdir. Reklamın necə qurulduğunu [bu bələdçidə](/blog/instagram-reklami-nece-verilir-tam-beledci) izah etmişik.

## Nəyi ölçmək lazımdır?
- Reels-in izlənmə müddəti və tam izlənmə faizi.
- Saxlama və göndərmə sayı.
- Profilə keçid və izləmə sayı.
- Ən vacibi: Direct-ə yazanların və sifariş verənlərin sayı.

## Nəticə
Instagram-da real böyümə hazır profil, faydalı Reels, mütəmadi plan, ünsiyyət və düzgün reklamın birləşməsidir. Bu sistemi sizin üçün qurmağımızı istəyirsinizsə, [SMM xidmətimizə](/smm-xidmeti) baxın.`,
    faq: [
      { q: 'Instagram izləyici almaq olar?', a: 'Tövsiyə etmirik. Saxta izləyicilər əlaqə qurmur, paylaşımlarınızın əlaqə faizini aşağı salır və alqoritm səhifənizi real insanlara daha az göstərir.' },
      { q: 'Instagram-da izləyici artırmağın ən sürətli yolu nədir?', a: 'Faydalı Reels-lər və ən yaxşı Reels-lərin hədəf auditoriyaya reklamla göstərilməsi. Hazır profil və mütəmadi paylaşım bunun təməlidir.' },
      { q: 'Instagram-da nə qədər tez-tez paylaşım etmək lazımdır?', a: 'Kiçik biznes üçün həftədə 3-4 Reels, 1-2 karusel və gündəlik story yaxşı başlanğıcdır. Mütəmadilik sayından daha vacibdir.' },
    ],
  },
};

export const newBlogPosts = [
  {
    id: 'targeting-nedir',
    slug: 'targeting-nedir',
    title: 'Targeting (target reklam) nədir və necə qurulur?',
    metaTitle: 'Targeting Nədir? Target Reklam Necə Qurulur — Bələdçi',
    metaDescription: 'Targeting nədir, target reklam necə işləyir? Məkan, yaş, maraqlar, xüsusi və oxşar auditoriyalar, remarketinq. Instagram və Facebook-da düzgün hədəfləmə üçün praktik bələdçi.',
    summary: 'Targetingin nə olduğunu, hansı hədəfləmə növlərinin olduğunu və Instagram, Facebook reklamlarında auditoriyanı necə düzgün qurmaq lazım olduğunu izah edirik.',
    category: 'Reklam',
    tags: ['Targeting', 'Target reklam', 'Instagram reklamı'],
    date: '2026-12-12',
    readTime: '8 dəq',
    image: '/blog_img_20.jpg',
    content: `Targeting (hədəfləmə) reklamınızın kimə göstəriləcəyini seçməkdir. "Target reklam" deyəndə Azərbaycanda adətən Instagram və Facebook-da seçilmiş auditoriyaya göstərilən pullu reklam nəzərdə tutulur. Düzgün targeting reklamı sizdən almaq ehtimalı olan insanlara göstərir. Səhv targeting isə büdcəni maraqlanmayan insanlara xərcləyir.

## Targeting necə işləyir?
Meta (Instagram və Facebook) istifadəçilərin yaşı, yeri, maraqları və platformadakı davranışı haqqında məlumata əsaslanır. Siz auditoriyanı müəyyən edirsiniz, sistem isə həmin auditoriya içində kampaniya məqsədinə uyğun hərəkət etmə ehtimalı ən yüksək olan insanları tapır. Ona görə targeting və kampaniya məqsədi birlikdə işləyir.

## Hədəfləmə növləri
### 1. Məkan
Ölkə, şəhər, rayon və ya xəritədə nöqtə ətrafında radius. Bakıda xidmət göstərən biznes reklamı bütün ölkəyə göstərməməlidir. Ofisinizin ətrafında xidmət göstərirsinizsə, radius hədəfləmə uyğundur.

### 2. Demoqrafiya
Yaş, cins və dil. Burada real müştərinizə baxın, təxminə yox. Məsələn, uşaq məhsulları alan çox vaxt valideynlərdir, uşaqlar deyil.

### 3. Maraqlar və davranışlar
İnsanların bəyəndiyi, izlədiyi və maraqlandığı mövzular: gözəllik, idman, daşınmaz əmlak, biznes və s. Maraqları həddindən artıq daraltmaq tövsiyə olunmur — çox dar auditoriyada reklam bahalaşır və sistem öyrənə bilmir.

### 4. Xüsusi auditoriyalar (Custom Audiences)
Sizinlə artıq əlaqəsi olan insanlar:
- Instagram və Facebook səhifənizlə əlaqə quranlar.
- Videolarınıza baxanlar.
- Saytınıza girənlər (Meta Pixel ilə).
- Müştəri siyahınız (telefon və ya e-poçt).

Bu insanlar sizi artıq tanıyır, ona görə onlara göstərilən reklam (remarketinq) adətən daha ucuz müraciət gətirir. Ətraflı: [Meta Pixel və remarketinq](/blog/meta-pixel-nedir-ve-remarketing-sirlari).

### 5. Oxşar auditoriyalar (Lookalike)
Meta mövcud müştərilərinizə və ya səhifə ilə əlaqə quranlara bənzəyən yeni insanları tapır. Mənbə auditoriya nə qədər keyfiyyətlidirsə (məsələn, real alıcılar), oxşar auditoriya da bir o qədər yaxşı olur.

### 6. Geniş (Advantage+) auditoriya
Meta-nın avtomatik hədəfləməsi: siz məkan və minimum şərtləri verirsiniz, sistem auditoriyanı özü tapır. Güclü kreativ və kifayət qədər məlumat olanda çox vaxt yaxşı nəticə verir.

## Auditoriyanı necə qurmaq lazımdır?
1. **Real müştərinizi təsvir edin:** kimdir, harada yaşayır, nəyə görə sizdən alır?
2. **Məkanı düzgün seçin:** yalnız xidmət göstərdiyiniz ərazi.
3. **2-3 auditoriya hazırlayın:** məsələn, maraqlara görə, oxşar auditoriya və geniş auditoriya.
4. **Eyni kreativlə test edin:** hansı auditoriyanın daha ucuz müraciət gətirdiyini görün.
5. **Remarketinqi əlavə edin:** səhifə ilə əlaqə quran, amma yazmayanlar üçün ayrıca reklam.

## Targetingdə ən çox edilən səhvlər
- Auditoriyanı həddindən artıq daraltmaq.
- Bütün Azərbaycanı seçmək, halbuki xidmət yalnız Bakıdadır.
- Remarketinqdən istifadə etməmək.
- Auditoriya ilə kreativi uyğunlaşdırmamaq: tələbəyə və şirkət rəhbərinə eyni mesaj.
- Targetingi düzgün qurub zəif kreativlə reklam vermək. Bu gün kreativ çox vaxt auditoriyadan da vacibdir.

## Targeting tək kifayət edirmi?
Xeyr. Reklamın nəticəsi üç şeydən asılıdır: doğru auditoriya, güclü kreativ və mesajlara sürətli cavab. Reklamın niyə nəticə vermədiyini [bu yazıda](/blog/reklam-verirem-niye-musteri-gelmir) ətraflı izah etmişik.

## Nəticə
Targeting reklam büdcəsinin hara xərcləndiyini müəyyən edir. Məkanı düzgün seçmək, bir neçə auditoriyanı test etmək və remarketinqdən istifadə etmək eyni büdcə ilə daha çox müraciət almağa imkan verir. Target reklamınızı biz quraq istəyirsinizsə, [Instagram və Facebook reklamı xidmətimizə](/xidmetlerimiz/instagram-ve-facebook-reklamlari) baxın — idarəetmə aylıq 200 AZN-dir.`,
    faq: [
      { q: 'Targeting nədir?', a: 'Targeting reklamın kimə göstəriləcəyini seçməkdir: məkan, yaş, maraqlar, davranış və ya sizinlə artıq əlaqəsi olan insanlar.' },
      { q: 'Target reklam ilə "Gücləndir" düyməsi eyni şeydir?', a: 'Xeyr. "Gücləndir" düyməsində hədəfləmə və test imkanları məhduddur. Tam targeting imkanları Meta Ads Manager-dədir.' },
      { q: 'Remarketinq nədir?', a: 'Remarketinq saytınıza girən, videolarınıza baxan və ya səhifənizlə əlaqə quran, amma hələ almayan insanlara yenidən reklam göstərməkdir.' },
      { q: 'Auditoriya nə qədər dar olmalıdır?', a: 'Çox dar auditoriya reklamı bahalaşdırır və sistemin öyrənməsinə mane olur. Məkanı dəqiq seçib maraqları həddindən artıq daraltmamaq daha yaxşıdır.' },
    ],
  },

  {
    id: 'reklam-verirem-niye-musteri-gelmir',
    slug: 'reklam-verirem-niye-musteri-gelmir',
    title: 'Reklam verirəm, niyə müştəri gəlmir? 7 əsas səbəb və həll yolu',
    metaTitle: 'Reklam Verirəm, Müştəri Gəlmir — 7 Səbəb və Həll',
    metaDescription: 'Instagram reklamına pul xərcləyirsiniz, amma mesaj gəlmir? Reklamın işləməməsinin 7 əsas səbəbi: səhv məqsəd, boost, zəif kreativ, gec cavab və s. Hər birinin həlli.',
    summary: 'Reklama pul xərcləyib nəticə almayan sahibkarlar üçün: reklamın işləməməsinin ən çox rast gəlinən 7 səbəbi və hər birinin praktik həlli.',
    category: 'Reklam',
    tags: ['Instagram reklamı', 'Target', 'Satış'],
    date: '2026-12-12',
    readTime: '8 dəq',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    content: `"Reklama pul verdim, iki nəfər "qiymət?" yazdı, o da cavab vermədi." Bu cümləni sahibkarlardan çox tez-tez eşidirik. Sonra gələn nəticə də adətən eynidir: "Instagram reklamı işləmir."

Əslində reklam işləyir. Problem demək olar ki, həmişə aşağıdakı yeddi səbəbdən birində və ya bir neçəsindədir.

## 1. Reklamı "Gücləndir" düyməsi ilə verirsiniz
Postun altındakı "Gücləndir" düyməsinə basmaq ən asan yoldur, amma pulun böyük hissəsi kimə və niyə göstərildiyini bilmədən xərclənir. Kampaniya məqsədi, auditoriya testi və optimallaşdırma imkanları məhduddur.

**Həll:** reklamı Meta Ads Manager-dən, konkret məqsədlə qurun. Addımları [Instagram reklamı necə verilir](/blog/instagram-reklami-nece-verilir-tam-beledci) yazısında izah etmişik.

## 2. Səhv kampaniya məqsədi
Mesaj istəyirsiniz, amma "tanınma" və ya "baxış" məqsədi seçmisiniz. Bu halda Meta reklamı izləyəcək, amma yazmayacaq insanlara göstərir — çünki siz ondan məhz bunu istəmisiniz.

**Həll:** xidmət biznesi üçün çox vaxt "Mesajlar" və ya "Müraciətlər" məqsədi düzgün seçimdir.

## 3. Reklamda nə satdığınız bilinmir
Gözəl vizual, loqo, bir az musiqi və "bizi seçin" yazısı. Müştəri üç saniyədə qərar verir: bu mənə lazımdırmı? Reklamda fayda, qiymət və ya aydın təklif yoxdursa, keçib gedir.

**Həll:** reklamın ilk saniyəsində problemi və ya təklifi göstərin. Qiyməti yazmaqdan qorxmayın — "qiymət Direct-də" yazısı çox vaxt insanı yazmaqdan yayındırır.

## 4. Auditoriya ya çox dar, ya da tamamilə səhvdir
Bəzən reklam Bakıda xidmət göstərən biznes üçün bütün ölkəyə, bəzən isə o qədər dar auditoriyaya göstərilir ki, Meta alqoritmi öyrənə bilmir.

**Həll:** xidmət göstərdiyiniz ərazini və real müştərinizin yaşını seçin, maraqları həddindən artıq daraltmayın, mövcud müştərilərinizə oxşar auditoriyanı test edin.

## 5. Mesaja gec cavab verirsiniz
Bu, ən çox pul itirən səbəbdir. Müştəri yazır, siz üç saat sonra "salam, buyurun" yazırsınız. O isə artıq rəqibinizdən alıb. Reklam müştərini qapıya gətirir, satışı isə Direct bağlayır.

**Həll:** reklam aktiv olan saatlarda mesajlara dərhal cavab verin, tez-tez verilən suallar üçün hazır cavablar yazın. [WhatsApp Business ilə avtomatlaşdırma](/blog/whatsapp-business-ile-musteri-xidmetlerini-avtomatlasdirmaq) da kömək edir.

## 6. Səhifəniz etibar yaratmır
Reklamı görən insan profilə keçir və görür: son paylaşım aylar əvvəl, rəy yox, qiymət yox, komanda yox. Yazmadan çıxır.

**Həll:** reklamdan əvvəl səhifəni hazırlayın: aydın bio, highlight-larda qiymət və rəylər, son həftələrdə paylaşımlar, iş prosesindən videolar.

## 7. Bir reklamla başlayıb bir həftəyə nəticə gözləyirsiniz
Bir kreativ, bir auditoriya, bir neçə gün — və "işləmədi" qərarı. Reklam test prosesidir.

**Həll:** eyni vaxtda bir neçə kreativ və auditoriya ilə başlayın, ilk günlərin nəticəsinə baxıb baha işləyəni dayandırın, ucuz müraciət gətirənin büdcəsini artırın.

## Qısa yoxlama siyahısı
- Reklam Ads Manager-dən verilirmi?
- Kampaniya məqsədi "Mesajlar" və ya "Müraciətlər"dirmi?
- Reklamın ilk 3 saniyəsində təklif aydındırmı?
- Auditoriya real müştərinizə uyğundurmu?
- Mesajlara 5–10 dəqiqə ərzində cavab verilirmi?
- Profil reklamdan gələn insana etibar yaradırmı?
- Ən azı 2–3 kreativ test edilirmi?

Bu suallardan birinə "yox" cavabı verirsinizsə, problemi tapmısınız.

## Nəticə
Reklamın işləməməsi demək olar ki, həmişə düzəldilə bilən səhvlərdən qaynaqlanır. Bunları özünüz düzəltməyə vaxtınız yoxdursa, [Instagram və Facebook reklamı xidmətimizdə](/xidmetlerimiz/instagram-ve-facebook-reklamlari) reklamın qurulmasını, testləri və gündəlik optimallaşdırmanı biz edirik.`,
    faq: [
      { q: 'Instagram reklamı niyə mesaj gətirmir?', a: 'Ən çox rast gəlinən səbəblər: "Gücləndir" düyməsindən istifadə, səhv kampaniya məqsədi, aydın təklifi olmayan kreativ, səhv auditoriya və mesajlara gec cavab verilməsi.' },
      { q: 'Reklamın nəticəsini nə qədər gözləmək lazımdır?', a: 'İlk mesajlar adətən reklam başlayandan qısa müddət sonra gəlir. Hansı kreativ və auditoriyanın ən yaxşı işlədiyi isə bir-iki həftəlik testdən sonra aydın olur.' },
      { q: 'Reklam üçün qiyməti yazmaq lazımdır?', a: 'Əksər hallarda bəli. Aydın qiymət və ya "...-dan başlayan" qiymət insanı yazmağa həvəsləndirir, "qiymət Direct-də" isə çox vaxt marağı azaldır.' },
    ],
  },

  {
    id: 'instagram-reklami-qiymeti-2026',
    slug: 'instagram-reklami-qiymeti-2026',
    title: 'Instagram reklamı neçəyə başa gəlir? Qiymət və büdcə bələdçisi (2026)',
    metaTitle: 'Instagram Reklamı Qiyməti 2026 — Büdcə Necə Hesablanır',
    metaDescription: 'Instagram reklamının qiyməti nədən asılıdır: reklam büdcəsi, idarəetmə haqqı, kreativ xərcləri. Büdcəni necə planlamalı və pulu boşa xərcləməməli — Bakı üçün bələdçi.',
    summary: 'Instagram reklamına nə qədər pul ayırmaq lazımdır? Qiymətin hansı hissələrdən ibarət olduğunu, nədən asılı olduğunu və büdcəni necə planlamaq lazım olduğunu izah edirik.',
    category: 'Reklam',
    tags: ['Instagram reklamı', 'Qiymət', 'Büdcə'],
    date: '2026-12-12',
    readTime: '7 dəq',
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=800&q=80',
    content: `"Instagram reklamı neçəyə başa gəlir?" — sahibkarların ən çox verdiyi sualdır. Qısa cavab: qiymət sizin seçdiyiniz büdcədən, sahənizdəki rəqabətdən və reklamın keyfiyyətindən asılıdır. Bu yazıda qiymətin hansı hissələrdən ibarət olduğunu və büdcəni necə planlamaq lazım olduğunu izah edirik.

## Reklamın qiyməti üç hissədən ibarətdir
### 1. Reklam büdcəsi (Meta-ya ödənilən məbləğ)
Bu, reklamın göstərilməsi üçün birbaşa Meta-ya (Instagram və Facebook) ödədiyiniz puldur. Gündəlik və ya ümumi büdcəni özünüz təyin edirsiniz və məbləğ reklam hesabına bağlı kartınızdan çıxılır. Minimum məbləğ böyük deyil, ona görə kiçik büdcə ilə də başlamaq mümkündür.

### 2. İdarəetmə haqqı
Reklamı özünüz qurmursunuzsa, mütəxəssis və ya agentlik reklamın strategiyası, qurulması, testləri və gündəlik optimallaşdırması üçün xidmət haqqı alır. Netra Marketing-də Instagram və Facebook reklamının idarə olunması aylıq 200 AZN-dir. Reklam büdcəsi bu məbləğə daxil deyil və birbaşa sizin kartınızdan ödənilir.

### 3. Kreativ (video və dizayn)
Reklam üçün video və ya dizayn lazımdır. Hazır materiallarınız varsa, əlavə xərc olmaya bilər. Yoxdursa, video çəkiliş, montaj və dizayn ayrıca hesablanır. Netra-da məsələn, post dizaynı 15 AZN-dən, Reels montajı 40 AZN-dən başlayır. Ayda mütəmadi kontent lazımdırsa, [SMM paketləri](/smm-xidmeti) daha sərfəli olur, çünki onlara reklam idarəsi də daxildir.

## Reklamın qiyməti nədən asılıdır?
- **Sahədəki rəqabət:** eyni auditoriyaya çox biznes reklam verəndə göstərilmə bahalaşır.
- **Auditoriya:** çox dar və ya rəqabətli auditoriya daha baha başa gəlir.
- **Kreativin keyfiyyəti:** insanların izlədiyi və reaksiya verdiyi reklam Meta tərəfindən daha ucuz göstərilir. Zəif kreativ eyni nəticə üçün daha çox pul tələb edir.
- **Kampaniya məqsədi:** mesaj, müraciət və ya satış məqsədlərinin qiyməti fərqlidir.
- **Mövsüm:** bayramlardan əvvəl və ilin sonunda rəqabət artır, reklam bahalaşır.

## Büdcəni necə planlamaq lazımdır?
1. **Məqsədi müəyyən edin:** ayda neçə müraciət və ya satış istəyirsiniz?
2. **Kiçik test büdcəsi ilə başlayın:** bir neçə kreativ və auditoriyanı yoxlayın.
3. **Bir müraciətin qiymətinə baxın:** reklam büdcəsini gələn müraciətlərin sayına bölün.
4. **Gəlirlə müqayisə edin:** müraciətlərin neçəsi satışa çevrilir və bir satış sizə nə qədər qazanc gətirir?
5. **İşləyən reklamı böyüdün:** müraciət qiyməti sərfəlidirsə, büdcəni tədricən artırın.

Bu yanaşma ilə büdcə "nə qədər xərcləyək?" sualından "hər manat bizə nə gətirir?" sualına çevrilir.

## Pulu boşa xərcləməmək üçün
- "Gücləndir" düyməsi əvəzinə Ads Manager-dən istifadə edin.
- Mesajlara dərhal cavab verin — gec cavab ən baha başa gələn səhvdir.
- Bir kreativə bağlı qalmayın, mütəmadi yeniləyin.
- Reklamdan əvvəl səhifənizi hazırlayın: bio, qiymətlər, rəylər.

Reklamın nəticə verməməsinin səbəblərini [reklam verirəm, niyə müştəri gəlmir?](/blog/reklam-verirem-niye-musteri-gelmir) yazısında ətraflı izah etmişik.

## Nəticə
Instagram reklamının qiyməti sabit rəqəm deyil: büdcəni siz seçirsiniz, nəticəni isə kreativ, auditoriya və optimallaşdırma müəyyən edir. Doğru qurulmuş reklamda əsas sual xərcin özü yox, bir müraciətin və bir satışın neçəyə başa gəlməsidir. Büdcənizi birlikdə planlamaq üçün [bizə yazın](/xidmetlerimiz/instagram-ve-facebook-reklamlari).`,
    faq: [
      { q: 'Instagram reklamı üçün minimum nə qədər pul lazımdır?', a: 'Meta-da minimum gündəlik büdcə böyük deyil, kiçik məbləğlə də başlamaq olar. Amma test üçün bir neçə kreativ və auditoriyanı yoxlamağa kifayət edən büdcə ayırmaq daha düzgündür.' },
      { q: 'Reklam büdcəsi idarəetmə haqqına daxildir?', a: 'Xeyr. Netra Marketing-də reklamın idarə olunması aylıq 200 AZN-dir, Meta-ya ödənilən reklam büdcəsi isə ayrıca olur və birbaşa sizin kartınızdan çıxılır.' },
      { q: 'Reklam niyə bahalaşır?', a: 'Rəqabət, dar auditoriya, zəif kreativ və mövsüm (bayramlar, ilin sonu) reklamın qiymətini artıran əsas səbəblərdir.' },
    ],
  },

  {
    id: 'smm-agentliyi-yoxsa-oz-smm-menecer',
    slug: 'smm-agentliyi-yoxsa-oz-smm-menecer',
    title: 'SMM agentliyi, freelancer, yoxsa öz SMM menecerin? Hansını seçməli',
    metaTitle: 'SMM Agentliyi, Freelancer, yoxsa Öz SMM Menecer?',
    metaDescription: 'Sosial mediani kim idarə etməlidir: agentlik, freelancer, yoxsa işə götürdüyünüz SMM menecer? Hər birinin üstünlükləri, riskləri və hansı biznesə uyğun olduğu.',
    summary: 'Sosial media üçün agentlik, freelancer və ya ştatda SMM menecer seçiminin üstünlüklərini və risklərini müqayisə edirik ki, biznesinizə uyğun qərar verəsiniz.',
    category: 'SMM',
    tags: ['SMM', 'Agentlik', 'SMM menecer'],
    date: '2026-12-12',
    readTime: '7 dəq',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80',
    content: `Biznes sosial mediada ciddi fəaliyyətə başlamaq istəyəndə ilk sual budur: bu işi kim görəcək? Üç əsas seçim var: SMM agentliyi, freelancer (sərbəst mütəxəssis) və ya ştatda işləyən öz SMM menecerin. Hər birinin öz yeri var — doğru seçim biznesinizin ölçüsündən, büdcəsindən və məqsədindən asılıdır.

## Sosial mediada nəticə üçün hansı bacarıqlar lazımdır?
Seçimdən əvvəl görüləcək işə baxaq. Nəticə üçün adətən bunlar lazımdır:
- Strategiya və kontent planı
- Video çəkiliş
- Montaj (Reels, TikTok)
- Qrafik dizayn
- Mətn yazmaq
- Target reklamın qurulması və optimallaşdırılması
- Nəticələrin təhlili

Bu siyahı seçimi asanlaşdırır: sual "kim post paylaşacaq?" deyil, "bu bacarıqların hamısını kim təmin edəcək?"dır.

## Öz SMM menecerin (ştatda)
### Üstünlükləri
- Biznesinizi içəridən tanıyır, hər gün yanınızdadır.
- Sürətli reaksiya: məkanda baş verəni dərhal paylaşa bilər.
- Yalnız sizin brendinizlə məşğul olur.

### Riskləri
- Bir nəfər adətən bütün bacarıqlara eyni səviyyədə malik olmur: yaxşı mətn yazan hər zaman yaxşı montaj etmir, yaxşı dizayner hər zaman reklamı yaxşı idarə etmir.
- Maaşdan əlavə avadanlıq, proqramlar, reklam təcrübəsi və təlim xərcləri yaranır.
- Əməkdaş məzuniyyətə çıxanda və ya işdən gedəndə səhifə dayanır.

**Kimə uyğundur:** gündəlik çoxlu kontent tələb edən, böyük və sabit büdcəsi olan bizneslərə.

## Freelancer
### Üstünlükləri
- Adətən agentlikdən ucuz başa gəlir.
- Konkret iş üçün çevikdir: məsələn, yalnız dizayn və ya yalnız reklam.

### Riskləri
- Bir neçə müştəri ilə eyni vaxtda işləyir, vaxtı məhduddur.
- Çox vaxt bir sahə üzrə güclüdür, digər işlər üçün başqa adam axtarmaq lazım gəlir.
- Davamlılıq riski: xəstələnəndə və ya başqa layihəyə keçəndə iş dayanır.

**Kimə uyğundur:** konkret, birdəfəlik və ya dar işlər üçün — məsələn, loqo, bir neçə dizayn və ya qısa müddətli reklam.

## SMM agentliyi
### Üstünlükləri
- Bütün bacarıqlar bir yerdədir: strategiya, çəkiliş, montaj, dizayn, reklam — hər birini ayrı mütəxəssis görür.
- Müxtəlif sahələrdə təcrübə: agentlik nəyin işlədiyini başqa layihələrdə artıq görüb.
- Davamlılıq: bir nəfər olmayanda iş dayanmır.
- Avadanlıq və proqramlar agentliyə aiddir.

### Riskləri
- Agentlik biznesinizi ilk aylarda içəridən tanımır — tanışlıq və açıq ünsiyyət vacibdir.
- Hər agentlik eyni keyfiyyətdə deyil: real iş nümunələrinə baxmaq lazımdır.

**Kimə uyğundur:** kontent, reklam və strategiyanı bir yerdən idarə etmək istəyən kiçik və orta bizneslərə.

## Seçim edərkən verilməli suallar
1. Ayda nə qədər kontent lazımdır: neçə video, neçə dizayn?
2. Target reklamı kim idarə edəcək?
3. Hesabatı kim hazırlayacaq və nəticəni necə ölçəcəyik?
4. Mütəxəssis olmayanda iş davam edəcəkmi?
5. Real iş nümunələri varmı?

## Agentlik seçərkən nəyə baxmalı?
- **Real iş nümunələri:** başqa müştərilərin səhifələrinə özünüz baxın. Bizim işlərimiz [iş nümunələri](/real-is-numuneleri) səhifəsindədir.
- **Aydın paketlər:** nə daxildir — neçə video, neçə dizayn, reklam idarəsi varmı?
- **Hesabat:** ay sonunda nəticə necə göstəriləcək?
- **Ünsiyyət:** kimlə və necə əlaqə saxlayacaqsınız?

## Nəticə
Hər seçimin öz yeri var. Bir və ya iki işə ehtiyacınız varsa, freelancer kifayət edə bilər. Böyük komanda və gündəlik kontent lazımdırsa, ştatda menecer düşünülə bilər. Strategiya, kontent və reklamı bir yerdən, davamlı və ölçülə bilən şəkildə idarə etmək istəyirsinizsə, agentlik ən balanslı seçimdir. Netra-nın paketlərinə [SMM xidməti](/smm-xidmeti) səhifəsində baxa bilərsiniz.`,
    faq: [
      { q: 'SMM agentliyi freelancerdən niyə bahadır?', a: 'Agentlikdə strategiya, video çəkiliş, montaj, dizayn və reklamı ayrı-ayrı mütəxəssislər görür, avadanlıq və proqramlar da agentliyə aiddir. Freelancer adətən bir və ya iki iş üzrə güclü olur.' },
      { q: 'Kiçik biznes üçün hansı seçim daha yaxşıdır?', a: 'Kontent, reklam və strategiyanı bir yerdən idarə etmək istəyən kiçik biznes üçün agentlik və ya agentlik paketi adətən ən balanslı seçimdir. Yalnız dar iş lazımdırsa, freelancer kifayət edə bilər.' },
      { q: 'Agentlik seçərkən nəyə baxmaq lazımdır?', a: 'Real iş nümunələrinə, paketlərə nə daxil olduğuna, hesabatın necə veriləcəyinə və ünsiyyətin necə qurulacağına.' },
    ],
  },
];

const slugify = (title = '') =>
  title.toLowerCase()
    .replace(/ə/g, 'e').replace(/ü/g, 'u').replace(/ö/g, 'o')
    .replace(/ş/g, 's').replace(/ç/g, 'c').replace(/ğ/g, 'g')
    .replace(/ı/g, 'i').replace(/İ/g, 'i')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

/**
 * Firestore + kod yazılarını birləşdirir:
 * kod defaultları + yeni yazılar → Firestore eyni slug-da qalib gəlir → blogOverrides ən sonda tətbiq olunur.
 */
export const mergeBlogPosts = (firestorePosts = []) => {
  const bySlug = new Map();
  [...defaultBlogPosts, ...newBlogPosts].forEach((p) => bySlug.set(p.slug, p));
  firestorePosts.forEach((p) => {
    const slug = p.slug || slugify(p.title);
    bySlug.set(slug, { ...bySlug.get(slug), ...p, slug });
  });
  Object.entries(blogOverrides).forEach(([slug, o]) => {
    if (bySlug.has(slug)) bySlug.set(slug, { ...bySlug.get(slug), ...o });
  });
  return [...bySlug.values()].sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
};

/** Prerender və sitemap üçün kodda olan bütün bloq slug-ları */
export const codeBlogSlugs = () => [...defaultBlogPosts, ...newBlogPosts].map((p) => p.slug);
