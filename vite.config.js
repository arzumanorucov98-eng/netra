import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import Prerender from '@prerenderer/rollup-plugin'
import fs from 'node:fs'
import path from 'node:path'
import { seoConfig, SITE_URL } from './src/data/seoConfig.js'
import { blogCategories } from './src/data/blogData.js'
import { caseStudies } from './src/data/caseStudies.js'
import { mergeBlogPosts, blogOverrides, newBlogPosts, retiredBlogPosts } from './src/data/blogSeo.js'
import { pageDates } from './src/data/pageDates.js'
import { serviceSeo, mergeServices, serviceHref } from './src/data/serviceSeo.js'
import { homeFaq } from './src/data/faq.js'
import { packagesFaq } from './src/data/packagesGuide.js'
import { servicesList } from './src/data/content.js'

const lastModByRoute = {}
let fetchedDynamicRoutes = false
let firestoreBlogPosts = []

// Məlumatları Firebase REST API vasitəsilə asinxron çəkmək üçün funksiya
// Kodda olan bloq yazıları (köhnə defaultlar + yeni yazılar) Firestore-dan asılı olmadan prerender və sitemap-a düşür
function withCodeBlogRoutes(routes) {
  const set = new Set(routes);
  mergeBlogPosts([]).forEach((p) => {
    set.add('/blog/' + p.slug);
    const catSlug = blogCategories.find((c) => c.name === p.category)?.slug;
    if (catSlug && catSlug !== 'hamisi') set.add('/blog/category/' + catSlug);
  });
  Object.entries(blogOverrides).forEach(([slug, o]) => { if (o.updated) lastModByRoute['/blog/' + slug] = o.updated; });
  newBlogPosts.forEach((p) => { lastModByRoute['/blog/' + p.slug] = p.date; });
  return [...set];
}

// Firestore REST: müvəqqəti şəbəkə xətası build-i pozmasın deyə bir neçə dəfə yenidən cəhd edir
async function fetchFirestore(collection, tries = 4) {
  const url = `https://firestore.googleapis.com/v1/projects/netra-csm/databases/(default)/documents/${collection}?pageSize=300`
  let lastError
  for (let i = 1; i <= tries; i++) {
    try {
      const res = await fetch(url)
      if (!res.ok) throw new Error(`${collection}: HTTP ${res.status}`)
      const data = await res.json()
      if (!data.documents?.length) throw new Error(`${collection}: sənəd gəlmədi`)
      return data
    } catch (e) {
      lastError = e
      console.warn(`[firestore] ${collection} cəhd ${i}/${tries} alınmadı: ${e.message}`)
      if (i < tries) await new Promise((r) => setTimeout(r, 2000 * i))
    }
  }
  throw lastError
}

async function getDynamicRoutes() {
  const staticRoutes = [
    '/',
    '/haqqimizda',
    '/arzuman-orucov',
    '/xidmetlerimiz',
    '/paketler',
    '/oz-paketini-yarat',
    '/kataloq',
    '/blog',
    '/smm-xidmeti',
    '/xidmetlerimiz/seo-geo-xidmeti',
    '/real-is-numuneleri',
    '/elaqe',
    '/faq',
    '/mexfilik-siyaseti',
    '/vakansiyalar',
    '/model-ol',
    ...caseStudies.map((c) => '/real-is-numuneleri/' + c.slug)
  ];

  try {
    // Blog postları çək
    const blogData = await fetchFirestore('blogPosts');
    
    const blogRoutes = [];
    const categories = new Set();
    
    if (blogData.documents) {
      firestoreBlogPosts = blogData.documents.map((d) => {
        const f = d.fields || {};
        const v = (k) => f[k]?.stringValue || '';
        return { title: v('title'), slug: v('slug') || undefined, summary: v('summary'), metaDescription: v('metaDescription'), date: v('date'), category: v('category') };
      });
      blogData.documents.forEach(d => {
        const title = d.fields.title?.stringValue || '';
        const slug = d.fields.slug?.stringValue || title.toLowerCase()
          .replace(/ə/g, 'e').replace(/ü/g, 'u').replace(/ö/g, 'o')
          .replace(/ş/g, 's').replace(/ç/g, 'c').replace(/ğ/g, 'g')
          .replace(/ı/g, 'i').replace(/İ/g, 'i')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '');
        
        if (slug && !retiredBlogPosts[slug]) {
          blogRoutes.push('/blog/' + slug);
          lastModByRoute['/blog/' + slug] = d.updateTime;
        }
        
        if (retiredBlogPosts[slug]) return;
        const cat = d.fields.category?.stringValue;
        const catSlug = blogCategories.find((c) => c.name === cat)?.slug
        if (catSlug && catSlug !== 'hamisi') categories.add('/blog/category/' + catSlug);
      });
    }

    // Xidmətləri çək
    const serviceRoutes = [];
    try {
      const srvData = await fetchFirestore('services');
      
      if (srvData.documents) {
        srvData.documents.forEach(d => {
          const title = d.fields.title?.stringValue || '';
          const slug = d.fields.slug?.stringValue || title.toLowerCase()
            .replace(/ə/g, 'e').replace(/ü/g, 'u').replace(/ö/g, 'o')
            .replace(/ş/g, 's').replace(/ç/g, 'c').replace(/ğ/g, 'g')
            .replace(/ı/g, 'i').replace(/İ/g, 'i')
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '');
          
          if (slug && slug !== 'sosial-media-idareciliyi') {
            serviceRoutes.push('/xidmetlerimiz/' + slug);
            lastModByRoute['/xidmetlerimiz/' + slug] = d.updateTime;
          }
        });
      }
    } catch (e) {
      console.error("Firebase-dən xidmətləri çəkərkən xəta:", e);
      // CI-da xidmətlər olmadan build canlıya boş xidmət səhifələri çıxarırdı (13 dekabr 2026)
      if (process.env.CI) throw e;
    }

    fetchedDynamicRoutes = blogRoutes.length > 0;
    if (process.env.CI && (!fetchedDynamicRoutes || serviceRoutes.length === 0)) {
      throw new Error('Firestore-dan bloq/xidmət məlumatı gəlmədi — natamam sayt canlıya çıxmasın deyə build dayandırıldı');
    }
    return withCodeBlogRoutes([...staticRoutes, ...serviceRoutes, ...blogRoutes, ...Array.from(categories)]);
  } catch (error) {
    console.error("Route-ları çəkərkən xəta:", error);
    // GitHub Actions-da (CI=true) Firestore alınmasa build dayanır: köhnə sitemap və boş xidmət səhifələri
    // səssizcə canlıya çıxmasın. Lokalda isə köhnə qaydada davam edir.
    if (process.env.CI) throw error;
    return withCodeBlogRoutes(staticRoutes);
  }
}


// Olmayan ünvanlar üçün səhifə: prerender olunur və dist/404.html kimi yazılır.
// Firebase Hosting bu faylı 404 status kodu ilə qaytarır (sitemap-a düşmür).
const NOT_FOUND_ROUTE = '/404'

const DEFAULT_TITLE = 'Netra Marketing | SMM və Rəqəmsal Marketinq Agentliyi'

const canonicalFor = (route) => (route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`)

const escapeAttr = (v) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Hər prerender olunmuş səhifədə tam olaraq bir düzgün canonical, og:url və description olsun
function normalizeHead(html, route) {
  // 404 səhifəsinin canonical-ı olmamalıdır (noindex)
  if (route === NOT_FOUND_ROUTE) return html
  const url = canonicalFor(route)
  html = html.replace(/<link[^>]+rel="canonical"[^>]*>/g, '')
  html = html.replace(/<meta[^>]+property="og:url"[^>]*>/g, '')
  html = html.replace('</head>', `<link rel="canonical" href="${url}" data-rh="true"><meta property="og:url" content="${url}" data-rh="true"></head>`)

  const descs = html.match(/<meta[^>]+name="description"[^>]*>/g) || []
  if (descs.length > 1) {
    const keep = descs.find((t) => t.includes('data-rh')) || descs[descs.length - 1]
    descs.forEach((t) => { if (t !== keep) html = html.replace(t, '') })
  }

  // og:title brend adı ilə başlayır: sosial paylaşımda və AI sistemlərində şirkət adı
  // title, og:title və schema-da eyni görünsün ("Netra Marketing | Səhifə başlığı")
  html = html.replace(/<meta([^>]*?)property="og:title"([^>]*?)content="([^"]*)"([^>]*)>/g, (m, a, b, content, c) => {
    if (content.startsWith('Netra Marketing')) return m
    const page = content.replace(/\s*(\||—|-)\s*Netra( Marketing)?\s*$/, '')
    return `<meta${a}property="og:title"${b}content="Netra Marketing | ${page}"${c}>`
  })

  const cfg = seoConfig[route]
  if (cfg) {
    if (html.includes(`<title>${DEFAULT_TITLE}</title>`)) {
      html = html.replace(`<title>${DEFAULT_TITLE}</title>`, `<title>${cfg.title}</title>`)
    }
    if (!html.includes('data-rh="true" name="description"') && !/<meta[^>]+name="description"[^>]+data-rh/.test(html)) {
      html = html.replace(/<meta[^>]+name="description"[^>]*>/, `<meta name="description" content="${escapeAttr(cfg.description)}">`)
    }
  }
  return html
}

// framer-motion-un başlanğıc stili (opacity: 0; transform: ...) Puppeteer-in çəkdiyi HTML-də qalırdı:
// JS işlətməyən AI botları və brauzer JS yüklənənə qədər mətni görünməz alırdı (başlıq da daxil).
// Statik HTML-də bu blokları son, görünən vəziyyətinə gətiririk.
function revealMotion(html) {
  return html.replace(/style="([^"]*)"/g, (m, css) => {
    if (!/opacity:\s*0(\.0+)?(;|$)/.test(css)) return m
    const rest = css
      .split(';')
      .map((d) => d.trim())
      .filter((d) => d && !/^(opacity|transform)\s*:/.test(d))
      .join('; ')
    return rest ? `style="${rest};"` : ''
  })
}

const xmlEscape = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Bloq üçün RSS lenti: dist/rss.xml (Firestore + kod yazıları, ən yeni 50)
function rssPlugin() {
  return {
    name: 'netra-rss',
    apply: 'build',
    writeBundle(options) {
      const posts = mergeBlogPosts(firestoreBlogPosts.filter((p) => p.title)).slice(0, 50)
      const toDate = (d) => { const t = new Date(d); return isNaN(t) ? null : t.toUTCString() }
      const items = posts.map((p) => {
        const url = `${SITE_URL}/blog/${p.slug}`
        const pub = toDate(p.updated || p.date)
        return `    <item>\n      <title>${xmlEscape(p.title)}</title>\n      <link>${url}</link>\n      <guid isPermaLink="true">${url}</guid>\n` +
          (pub ? `      <pubDate>${pub}</pubDate>\n` : '') +
          (p.category ? `      <category>${xmlEscape(p.category)}</category>\n` : '') +
          `      <description>${xmlEscape(p.metaDescription || p.summary || '')}</description>\n    </item>`
      })
      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n  <channel>\n    <title>Netra Marketing Bloq</title>\n    <link>${SITE_URL}/blog</link>\n    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />\n    <description>SMM, reklam, SEO və rəqəmsal marketinq haqqında praktik yazılar — Netra Marketing, Bakı.</description>\n    <language>az</language>\n    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>\n${items.join('\n')}\n  </channel>\n</rss>\n`
      fs.writeFileSync(path.join(options.dir || 'dist', 'rss.xml'), xml)
    },
  }
}

const maxDate = (dates) => dates.filter(Boolean).map((d) => String(d).slice(0, 10)).sort().pop()

// AI axtarış sistemləri üçün maşın oxuya bilən fayllar: dist/ai/*.json və ai.txt
// (/.well-known/ai.txt firebase.json-da /ai/ai.txt-ə rewrite olunur, çünki "**/.*" upload-dan çıxarılır).
// Mənbə: faq.js, packagesGuide.js, content.js + serviceSeo.js — ayrıca yeniləmək lazım deyil.
function aiDiscoveryPlugin() {
  return {
    name: 'netra-ai-discovery',
    apply: 'build',
    writeBundle(options) {
      const dir = path.join(options.dir || 'dist', 'ai')
      fs.mkdirSync(dir, { recursive: true })
      const lastModified = maxDate(Object.values(pageDates))
      const write = (name, data) => fs.writeFileSync(path.join(dir, name), JSON.stringify(data, null, 2) + '\n')
      write('summary.json', {
        name: 'Netra Marketing',
        description: seoConfig['/'].description,
        url: SITE_URL,
        inLanguage: 'az',
        areaServed: 'Bakı, Azərbaycan',
        telephone: '+994519784946',
        address: 'Ziya Bünyadov prospekti, Bakı, AZ1118, Azərbaycan',
        llms: `${SITE_URL}/llms.txt`,
        lastModified,
      })
      write('faq.json', {
        faqs: [
          ...homeFaq.map(({ q, a }) => ({ question: q, answer: a })),
          ...packagesFaq.map(({ question, answer }) => ({ question, answer })),
        ],
      })
      write('service.json', {
        name: 'Netra Marketing',
        url: SITE_URL,
        capabilities: mergeServices(servicesList).map((s) => ({
          name: s.title,
          description: s.description || '',
          url: SITE_URL + serviceHref(s.slug),
        })),
        packages: `${SITE_URL}/paketler`,
      })
      fs.writeFileSync(path.join(dir, 'ai.txt'),
        `# Netra Marketing — ${SITE_URL}\n# AI sistemləri üçün icazələr. Ətraflı: ${SITE_URL}/llms.txt\nUser-Agent: *\nAllow: /\n`)
    },
  }
}

// Blog kateqoriyası slug-ı → həmin kateqoriyadakı yazıların marşrutları
function blogRoutesByCategory() {
  const map = {}
  mergeBlogPosts(firestoreBlogPosts.filter((p) => p.title)).forEach((p) => {
    const catSlug = blogCategories.find((c) => c.name === p.category)?.slug
    if (!catSlug) return
    ;(map[catSlug] ||= []).push('/blog/' + p.slug)
  })
  return map
}

function lastmodFor(route, routes) {
  if (lastModByRoute[route] && !route.startsWith('/xidmetlerimiz/')) return lastModByRoute[route].slice(0, 10)
  if (pageDates[route]) return pageDates[route]
  const caseDate = caseStudies.find((c) => route === '/real-is-numuneleri/' + c.slug)?.date
  if (caseDate) return caseDate
  if (route.startsWith('/real-is-numuneleri')) return pageDates['/real-is-numuneleri']
  if (route.startsWith('/xidmetlerimiz/')) {
    // Xidmət səhifəsi = Firestore mətni + kodda olan SEO mətni (serviceSeo.js)
    const slug = route.split('/')[2]
    return maxDate([lastModByRoute[route], serviceSeo[slug] ? pageDates.serviceDetail : null])
  }
  if (route === '/blog') return maxDate(routes.filter((r) => r.startsWith('/blog/') && !r.includes('/category/')).map((r) => lastModByRoute[r]))
  if (route.startsWith('/blog/category/')) {
    const posts = blogRoutesByCategory()[route.split('/')[3]] || []
    return maxDate(posts.map((r) => lastModByRoute[r]))
  }
  return null
}

function sitemapPlugin(routes) {
  return {
    name: 'netra-sitemap',
    apply: 'build',
    writeBundle(options) {
      // Firestore əlçatan deyilsə, public/sitemap.xml olduğu kimi qalır
      if (!fetchedDynamicRoutes) return
      const priority = (r) => (r === '/' ? '1.0' : r.split('/').length === 2 ? '0.8' : r.includes('/category/') ? '0.4' : '0.7')
      // lastmod yalnız real məzmun dəyişikliyi tarixidir; build tarixi yazılmır.
      // Tarixi bilinməyən səhifədə lastmod ümumiyyətlə yazılmır (Google bunu qəbul edir).
      const lastmods = routes.map((r) => lastmodFor(r, routes))
      const urls = routes.map((r, i) => {
        const lastmod = lastmods[i]
        return `  <url>\n    <loc>${canonicalFor(r)}</loc>\n` + (lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : '') + `    <priority>${priority(r)}</priority>\n  </url>`
      })
      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
      fs.writeFileSync(path.join(options.dir || 'dist', 'sitemap.xml'), xml)
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig(async () => {
  const dynamicRoutes = await getDynamicRoutes();
  
  return {
    plugins: [
      react(),
      Prerender({
        routes: [...dynamicRoutes, NOT_FOUND_ROUTE],
        // Prerender olunmamış SPA qabığı: dist/index_fallback.html (firebase.json rewrites onu göstərir,
        // ana səhifənin prerender HTML-i və canonical-ı başqa ünvanlarda təkrarlanmasın)
        fallback: true,
        renderer: '@prerenderer/renderer-puppeteer',
        rendererOptions: {
          maxConcurrentRoutes: 3,
          // window.__PRERENDER_INJECTED: Firestore məlumatı səhifəyə yazılsın (src/firebase/snapshot.js)
          inject: { prerender: true },
          renderAfterTime: 5000,
          timeout: 60000,
          // SEOHead/Helmet teqləri (canonical, schema, OG) səhifəyə yazılana qədər gözlə
          pageHandler: async (page, route) => {
            await page
              .waitForFunction(() => document.querySelectorAll('[data-rh]').length > 5, { timeout: 30000, polling: 200 })
              .catch(async () => {
                const n = await page.evaluate(() => document.querySelectorAll('[data-rh]').length).catch(() => -1)
                console.warn(`[prerender] Helmet tags did not appear in time: ${route} (data-rh=${n})`)
              })
          },
          // Fon tablarında Chrome animasiya kadrlarını dayandırır və react-helmet-async
          // meta teqlərini yaza bilmir. Bu bayraqlar hər səhifənin tam render olunmasını təmin edir.
          args: [
            '--disable-background-timer-throttling',
            '--disable-backgrounding-occluded-windows',
            '--disable-renderer-backgrounding',
          ],
        },
        postProcess(renderedRoute) {
          renderedRoute.route = renderedRoute.originalRoute
          renderedRoute.html = revealMotion(normalizeHead(renderedRoute.html, renderedRoute.originalRoute))
            // Puppeteer şrift CSS-nin onload-unu işə salıb media="all" yazır; render-i bloklamasın deyə geri qaytar
            .replace(/media="all" onload="this\.media='all'"/g, `media="print" onload="this.media='all'"`)
          if (renderedRoute.originalRoute === NOT_FOUND_ROUTE) renderedRoute.outputPath = '404.html'
        },
      }),
      sitemapPlugin(dynamicRoutes),
      rssPlugin(),
      aiDiscoveryPlugin(),
    ],
  }
})
