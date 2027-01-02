# Netra Marketing — netramarketing.az

SMM və rəqəmsal marketinq agentliyinin saytı (Bakı). Dil: Azərbaycan dili.

## Stack
- Vite + React 18 SPA, react-router, Tailwind, react-helmet-async
- Data (bloq, xidmətlər, paketlər, şirkət məlumatı): Firebase Firestore, layihə `netra-csm`; admin panel `/admin`
- Build zamanı `@prerenderer/rollup-plugin` (Puppeteer) bütün marşrutları statik HTML kimi render edir (`vite.config.js`)

## Deploy
- Domen Firebase Hosting-dədir (layihə `netra-csm`), Hostinger-də deyil
- `main`-ə push → GitHub Actions (`.github/workflows/deploy.yml`) → `npm run build` → Firebase Hosting `live`
- Secret: `FIREBASE_SERVICE_ACCOUNT_NETRA_CSM`; yoxdursa, build olur, amma deploy atlanır
- Əl ilə: `npm run build && npx firebase-tools deploy --only hosting --project netra-csm`
- Node 22 lazımdır (Puppeteer Node 18-də build-i sındırır)
- `firebase.json`: `trailingSlash: false`, ona görə `/haqqimizda` → `dist/haqqimizda/index.html`
- 404: `/404` marşrutu (`src/pages/NotFound.jsx`) prerender olunub `dist/404.html` kimi yazılır; Firebase olmayan ünvanlara onu 404 kodu ilə qaytarır. Ümumi `** → index.html` rewrite yoxdur: yalnız `/admin`, `/blog/**`, `/xidmetlerimiz/**` (deploy-dan sonra admin paneldə əlavə olunan yazı/xidmətlər üçün) `index_fallback.html`-ə (prerender olunmamış SPA qabığı) yönəlir. Yeni marşrut əlavə edəndə onu prerender siyahısına (`vite.config.js`) da əlavə et, yoxsa 404 verəcək

## SEO qaydaları
- Statik səhifələrin title/description/keywords: `src/data/seoConfig.js`
- Schema (Organization/MarketingAgency, WebSite, FAQPage, Breadcrumb): `src/components/SEOHead.jsx`
- Ana səhifə FAQ-ı və onun schema-sı eyni mənbədən: `src/data/faq.js`
- Bloq/xidmət detal səhifələri öz `<Helmet>`-lərini istifadə edir
- `sitemap.xml` build zamanı Firestore-dan avtomatik yaranır; Firestore əlçatan deyilsə, `public/sitemap.xml` istifadə olunur
- Sitemap `lastmod`: `pageDates.js`, Firestore `updateTime`, kod yazılarının tarixləri (`lastmodFor` in `vite.config.js`); tarixi bilinməyən səhifədə `lastmod` yazılmır. Build tarixini heç vaxt qoyma
- `vite.config.js` → `normalizeHead`: hər prerender səhifəsində bir canonical, bir description
- IndexNow: açar faylı `public/<32 hex>.txt`; deploy-dan sonra `scripts/indexnow.py` köhnə və yeni sitemap-ı müqayisə edib dəyişən URL-ləri göndərir (Bing → ChatGPT/Copilot, Yandex)
- `dateModified`: `src/data/pageDates.js` — səhifənin məzmununu dəyişəndə tarixi orada yenilə (build tarixi qoyma); xidmət detalları `serviceDetail` açarını istifadə edir
- RSS: build zamanı `dist/rss.xml` (vite.config.js → `rssPlugin`), `index.html`-də `<link rel="alternate">`
- Schema-larda Netra həmişə `{ '@id': 'https://netramarketing.az/#organization' }` ilə bağlanır
- AI axtarışı (GEO): `public/llms.txt`, `public/llms-full.txt`, `public/robots.txt`
- SMM paketləri (Görün, Seçil, Parla, Ulduz; 1/3/6 aylıq qiymət və səsli izah) kodda: `src/data/smmPackages.js`. Firestore-dakı köhnə Start/Standart/Premium/VIP qeydləri `mergePackages` ilə gizlədilir; Brend Quruculuğu və Target Firestore-dan gəlir
- "Öz paketini yarat" (PackageBuilder, xidmətlər `siteExtras.js` → `builderItems`): /paketler-in altında və ayrıca `/oz-paketini-yarat` (`src/pages/BuildPackage.jsx`); hər paketin Ətraflı pəncərəsinin sonunda link
- Paketlərin səsli izahları `public/audio/paket-*.mp3`; eyni anda bir səs (`src/utils/audioBus.js`); /paketler-də köməkçinin ilk toxunuş salamı çalmır
- Paket qiymətləri dəyişəndə bunları da yenilə: `smmPackages.js`, `faq.js`, `packagesGuide.js`, `seoConfig.js` (`/paketler`), `SmmService.jsx`, `llms.txt`, `llms-full.txt`, səs mətnləri və mp3-lər

## Xidmət səhifələri
- SMM əsas səhifəsi: `/smm-xidmeti` (`src/pages/SmmService.jsx`); `/xidmetlerimiz/sosial-media-idareciliyi` → 301 bura
- Xidmət SEO məzmunu (meta, uzun mətn, FAQ) kodda: `src/data/serviceSeo.js` — Firestore mətni qısadır, bu onun altında göstərilir
- Firestore-da olmayan xidmətlər `extraServices`-dədir (məs. `seo-geo-xidmeti`); `mergeServices` hər iki mənbəni birləşdirir

## Bloq
- Siyahı və yazı səhifəsi `mergeBlogPosts` (`src/data/blogSeo.js`) ilə Firestore + kod yazılarını birləşdirir; prerender/sitemap da kod yazılarını daxil edir
- `blogOverrides`: genişləndirilmiş yazılar (slug ilə) Firestore versiyasını əvəz edir — bu yazıları admin paneldə yox, kodda dəyiş
- `newBlogPosts`: yalnız kodda olan yeni yazılar; `faq` sahəsi səhifədə FAQ bölməsi + FAQPage schema verir
- Mətndə uydurma statistika/qiymət yazma; Netra qiymətləri: target idarəsi 200 AZN/ay (büdcə ayrıca), SMM paketləri aylıq 1 100 AZN-dən
- Hər yazı ən azı bir xidmət səhifəsinə daxili link verməlidir

## Təsisçi səhifəsi
- `/arzuman-orucov` (`src/pages/Founder.jsx`): Person/ProfilePage schema; Organization schema-da `founder` eyni `@id`-yə bağlıdır
- Məlum faktlar: Arzuman Orucov, marketoloq, Netra-nın təsisçisi, 5 il təcrübə. Şəkil və şəxsi linklər hələ verilməyib — uydurma

## İş nümunələri
- `/real-is-numuneleri` və `/real-is-numuneleri/:slug`; data `src/data/caseStudies.js`, şəkillər `public/is-numuneleri/<slug>-N.jpg`
- Yalnız müştərinin təsdiqlədiyi və ya ekran görüntüsündə görünən faktlar
- İzləyici və baxış saylarını mətndə yazma (sahibin istəyi)
- Kart şəkilləri `<slug>-card.jpg`: sol brend paneli + Instagram ekran görüntüsü; ana səhifədə `CaseCarousel` loqoların altında

## Şəkillər
- `public/is-numuneleri`, `public/partners`, `public/blog_img_*.jpg`: hər JPG-nin yanında `.webp` var (`python3 scripts/to-webp.py`). `<img>`-də `webp()` (`src/utils/img.js`) istifadə et; og:image/schema JPG qalır. Yeni şəkil əlavə edəndə skripti işə sal və `.webp`-ni də commit et

## Firebase SDK
- İctimai səhifələr `firebase/firestore/lite` istifadə edir (realtime yoxdur). Auth yalnız admin chunk-larında: `src/firebase/adminAuth.js` — ana paketə `firebase/auth` və ya tam `firebase/firestore` import etmə

## Etmə
- Gizli mətn, açar söz doldurma, saxta reyting/rəy schema-sı əlavə etmə (Google spam qaydaları)
- `index.html`-ə səhifəyə xas canonical/OG/schema yazma: onları SEOHead idarə edir
- Şəkilləri 1600px-dən böyük və ya ~250 KB-dan ağır yükləmə

## Render və Firestore snapshot
- `src/main.jsx` `createRoot` istifadə edir, `hydrateRoot` yox: Puppeteer prerender HTML-i React SSR çıxışı deyil, hydration hər səhifədə uyğunsuzluq verirdi.
- `src/firebase/snapshot.js`: prerender zamanı (`window.__PRERENDER_INJECTED`, vite.config.js `inject`) Firestore oxumaları `<script id="__netra_data">`-ya yazılır. Komponentlər ilk state-i `getSnapshot(key)` ilə götürür ki, məzmun yükləndikdən sonra dəyişməsin. Yeni ictimai Firestore oxuması əlavə etsən, `snapshotted(key, fn)` ilə bük və komponentdə `getSnapshot`-dan başla.
- Bloq yazılarının mətni snapshot-a yalnız açıq olan yazı üçün yazılır.

## Yerli SEO (NAP)
- Ünvan və Google Maps linki `src/data/content.js` (`address`, `mapsUrl`) və `SEOHead.jsx` schema-sındadır; Google Biznes Profili ilə eyni saxla. Firestore `settings/companyInfo` bu sahələri əvəz edə bilər (DataContext birləşdirir).

## Müraciət yolu (konversiya)
- WhatsApp linkləri `waLink(mətn)` (`src/utils/wa.js`) ilə: mesaj hazır mətnlə açılır (xidmət, paket, bloq adı)
- `src/utils/track.js`: bütün `wa.me`/`tel:` kliklərini GA4-ə `generate_lead` kimi göndərir (`method`, `cta_location` = ən yaxın `data-cta` və ya bölmənin `aria-label`-i). Yeni düymə əlavə edəndə `data-cta` ver
- `CallbackForm` ("Sizə zəng edək"): Firestore `orders`-ə `type: 'callback'` yazır, admin "Sifarişlər"də görünür; ana səhifənin sonu, SMM, xidmət detalı və bloq yazılarının sonunda
- Bloq təklifi: `src/components/BlogCta.jsx` (`offerForPost`: slug/teq, sonra kateqoriya → xidmət səhifəsi); 3+ H2 olan yazılarda ortada da qısa blok
- Mobil: `FloatingWhatsApp` mobildə alt zolaq (WhatsApp + Zəng), kompüterdə sağ alt düymə; layout-da `pb-14 md:pb-0`
