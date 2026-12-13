import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowLeft, Tag, ArrowRight } from 'lucide-react';
import { getBlogPosts } from '../firebase/api';
import { getSnapshot } from '../firebase/snapshot';
import { blogCategories } from '../data/blogData';
import { mergeBlogPosts, retiredBlogPosts } from '../data/blogSeo';
import { webp } from '../utils/img';
import { BlogCtaInline, BlogCtaEnd } from '../components/BlogCta';

/**
 * Markdown məzmunundakı linkləri React Router <Link> komponentinə çevirən parser
 * Misal: [Link Mətni](/xidmetlerimiz/smm) -> <Link to="/xidmetlerimiz/smm">Link Mətni</Link>
 */
const renderContentWithLinks = (text) => {
  // Markdown linklərini tap: [text](url)
  const parts = text.split(/(\[.*?\]\(\/.*?\))/g);
  return parts.map((part, i) => {
    const linkMatch = part.match(/\[(.*?)\]\((\/.*?)\)/);
    if (linkMatch) {
      return (
        <Link
          key={i}
          to={linkMatch[2]}
          className="text-blue-600 hover:text-blue-800 underline font-medium transition-colors"
        >
          {linkMatch[1]}
        </Link>
      );
    }
    return part;
  });
};

// Ardıcıl <li>-ləri <ul>/<ol> içinə yığır (siyahı elementləri siyahısız qalmasın, ekran oxuyucular və Lighthouse üçün)
const groupListItems = (nodes) => {
  const out = [];
  let buf = [];
  let tag = null;
  const flush = () => {
    if (buf.length) {
      const Tag = tag;
      out.push(<Tag key={`list-${buf[0].key}`}>{buf}</Tag>);
    }
    buf = [];
    tag = null;
  };
  nodes.forEach((node) => {
    const t = node?.type === 'li' ? (node.props.className.includes('list-decimal') ? 'ol' : 'ul') : null;
    if (!t) { flush(); out.push(node); return; }
    if (t !== tag) flush();
    tag = t;
    buf.push(node);
  });
  flush();
  return out;
};

/**
 * Markdown məzmununu HTML elementlərinə çevirən parser
 * H2, H3, list, bold, link və paraqrafları dəstəkləyir
 */
const renderMarkdownContent = (content) => {
  return groupListItems(content.split('\n').map((line, i) => {
    if (line.startsWith('### ')) {
      return <h3 key={i} className="text-xl font-bold text-primary mt-8 mb-3">{renderContentWithLinks(line.replace('### ', ''))}</h3>;
    }
    if (line.startsWith('## ')) {
      return <h2 key={i} className="text-2xl font-bold text-primary mt-8 mb-4">{renderContentWithLinks(line.replace('## ', ''))}</h2>;
    }
    if (line.startsWith('- ')) {
      const text = line.replace('- ', '');
      const parts = text.split(/(\*\*.*?\*\*)/g);
      return (
        <li key={i} className="ml-6 mb-2 list-disc text-gray-700">
          {parts.map((part, j) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={j}>{part.replace(/\*\*/g, '')}</strong>;
            }
            return renderContentWithLinks(part);
          })}
        </li>
      );
    }
    if (line.match(/^\d\. /)) {
      const text = line.replace(/^\d\. /, '');
      const parts = text.split(/(\*\*.*?\*\*)/g);
      return (
        <li key={i} className="ml-6 mb-2 list-decimal text-gray-700">
          {parts.map((part, j) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={j}>{part.replace(/\*\*/g, '')}</strong>;
            }
            return renderContentWithLinks(part);
          })}
        </li>
      );
    }
    if (line.trim() === '') return <br key={i} />;
    return (
      <p key={i} className="mb-3 text-gray-700 leading-relaxed">
        {line.split(/(\*\*.*?\*\*)/g).map((part, j) =>
          part.startsWith('**') && part.endsWith('**')
            ? <strong key={j}>{part.replace(/\*\*/g, '')}</strong>
            : <span key={j}>{renderContentWithLinks(part)}</span>
        )}
      </p>
    );
  }));
};

const clipDescription = (text = '', max = 158) => {
  const clean = String(text).replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:–—-]+$/, '') + '…';
};

const BlogPost = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  
  // İlkin post: prerender zamanı səhifəyə yazılmış Firestore məlumatı, yoxdursa koddakı yazılar
  const codePosts = mergeBlogPosts(getSnapshot('blogPosts') || []);
  const initialPost = codePosts.find(p => p.slug === slug) || null;
  const [post, setPost] = useState(initialPost);
  const [allPosts, setAllPosts] = useState(codePosts);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadPost = async () => {
      // Məqalə statik datada varsa, onu göstərməyə davam et (yükləmə ekranı yox)
      if (!initialPost) setLoading(true);
      try {
        const firebasePosts = await getBlogPosts();
        const posts = mergeBlogPosts(firebasePosts || []);
        setAllPosts(posts);
        const found = posts.find(p => p.slug === slug);
        setPost(found || initialPost || null);
      } catch {
        setAllPosts(codePosts);
        setPost(initialPost);
      }
      setLoading(false);
    };
    loadPost();
  }, [slug]);

  // Birləşdirilmiş yazılar (server tərəfdə də 301 var, firebase.json)
  if (retiredBlogPosts[slug]) return <Navigate to={retiredBlogPosts[slug]} replace />;

  // Yüklənmə zamanı
  if (loading) {
    return (
      <div className="py-20 bg-light min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Məqalə tapılmadı
  if (!post) {
    return (
      <div className="py-20 bg-light min-h-screen">
        <Helmet defer={false}>
          <title>Məqalə Tapılmadı | Netra Marketing</title>
          <meta name="robots" content="noindex, follow" />
        </Helmet>
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold text-primary mb-4">Məqalə Tapılmadı</h1>
          <p className="text-gray-600 mb-8">Axtardığınız məqalə mövcud deyil.</p>
          <Link to="/blog" className="inline-block bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-secondary transition-colors">
            Bloga Qayıt
          </Link>
        </div>
      </div>
    );
  }

  // Əlaqədar məqalələr (eyni kateqoriyadan, amma cari məqalə deyil)
  const relatedPosts = allPosts
    .filter(p => p.category === post.category && p.slug !== post.slug)
    .slice(0, 2);

  // Google təsviri ~160 simvoldan sonra kəsir: söz ortasında yox, son tam sözdə bitir
  const metaDescription = clipDescription(post.metaDescription || post.summary);

  return (
    <>
      <Helmet defer={false}>
        <title>{post.metaTitle || post.title + ' | Netra Marketing'}</title>
        <meta name="description" content={metaDescription} />
        <meta name="keywords" content={post.tags ? post.tags.join(', ') : ''} />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Netra Marketing" />

        {/* Canonical */}
        <link rel="canonical" href={`https://netramarketing.az/blog/${post.slug}`} />

        {/* Open Graph */}
        <meta property="og:title" content={post.metaTitle || post.title} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://netramarketing.az/blog/${post.slug}`} />
        {post.image && <meta property="og:image" content={post.image} />}
        {post.image && <meta property="og:image:alt" content={post.title} />}
        {!post.image && <meta property="og:image" content="https://netramarketing.az/logo.jpg" />}
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="az_AZ" />
        <meta property="og:site_name" content="Netra Marketing" />

        {/* Article-specific Open Graph */}
        {post.date && <meta property="article:published_time" content={post.date} />}
        <meta property="article:author" content="Netra Marketing" />
        {post.category && <meta property="article:section" content={post.category} />}
        {post.tags && post.tags.map((tag, i) => (
          <meta key={i} property="article:tag" content={tag} />
        ))}

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.metaTitle || post.title} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content={post.image || 'https://netramarketing.az/logo.jpg'} />
        <meta name="twitter:image:alt" content={post.title} />

        {/* JSON-LD: BlogPosting Schema */}
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.metaTitle || post.title,
          description: metaDescription,
          image: post.image || 'https://netramarketing.az/logo.jpg',
          datePublished: post.date,
          dateModified: post.updated || post.date,
          author: {
            '@id': 'https://netramarketing.az/#organization',
            '@type': 'Organization',
            name: 'Netra Marketing',
            url: 'https://netramarketing.az',
          },
          publisher: {
            '@id': 'https://netramarketing.az/#organization',
            '@type': 'Organization',
            name: 'Netra Marketing',
            url: 'https://netramarketing.az',
            logo: {
              '@type': 'ImageObject',
              url: 'https://netramarketing.az/logo.jpg',
            },
          },
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `https://netramarketing.az/blog/${post.slug}`,
          },
          keywords: post.tags ? post.tags.join(', ') : '',
          articleSection: post.category,
          inLanguage: 'az',
          url: `https://netramarketing.az/blog/${post.slug}`,
        })}</script>

        {/* JSON-LD: BreadcrumbList */}
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Ana Səhifə', item: 'https://netramarketing.az' },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://netramarketing.az/blog' },
            { '@type': 'ListItem', position: 3, name: post.title, item: `https://netramarketing.az/blog/${post.slug}` },
          ],
        })}</script>
        {post.faq && (
          <script type="application/ld+json">{JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: post.faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
          })}</script>
        )}
      </Helmet>

      <motion.article 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="py-20 bg-light min-h-screen" 
      >
        <div className="container mx-auto px-4 max-w-4xl">
          <Link 
            to="/blog"
            className="mb-8 text-blue-600 hover:text-blue-800 font-semibold flex items-center transition-colors inline-flex"
          >
            <ArrowLeft size={18} className="mr-2" /> Bütün məqalələrə qayıt
          </Link>
          
          {post.image && (
            <div className="w-full aspect-video overflow-hidden rounded-2xl shadow-sm mb-8 group">
              <img 
                src={webp(post.image)} 
                alt={`${post.title} — Netra Marketing bloq məqaləsi`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          )}
          
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-4 flex-wrap">
            <Link 
              to={`/blog/category/${blogCategories.find(c => c.name === post.category)?.slug || post.category.toLowerCase().replace(/\s+/g, '-')}`}
              className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium hover:bg-blue-200 transition-colors"
            >
              {post.category}
            </Link>
            <span className="flex items-center gap-1">
              <Calendar size={16} />
              <time dateTime={post.date}>{post.date}</time>
            </span>
            {post.updated && post.updated !== post.date && (
              <span>Yeniləndi: <time dateTime={post.updated}>{post.updated}</time></span>
            )}
            <span className="flex items-center gap-1">
              <Clock size={14} />
              {post.readTime}
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            {post.title}
          </h1>

          <div 
            className="prose prose-lg max-w-none prose-headings:text-primary prose-a:text-blue-600 hover:prose-a:text-blue-800 prose-img:rounded-xl bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-12"
          >
            {(() => {
              // Mətnin ortasındakı başlıqdan əvvəl qısa təklif bloku (ən azı 3 başlıq olan yazılarda)
              const lines = post.content.split('\n');
              const h2 = lines.reduce((acc, l, i) => (l.startsWith('## ') ? [...acc, i] : acc), []);
              if (h2.length < 3) return renderMarkdownContent(post.content);
              const cut = h2[Math.floor(h2.length / 2)];
              return (
                <>
                  {renderMarkdownContent(lines.slice(0, cut).join('\n'))}
                  <BlogCtaInline post={post} />
                  {renderMarkdownContent(lines.slice(cut).join('\n'))}
                </>
              );
            })()}
          </div>

          {post.faq && (
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-primary mb-4">Tez-tez verilən suallar</h2>
              <div className="space-y-3">
                {post.faq.map(({ q, a }) => (
                  <details key={q} className="group bg-white rounded-xl border border-gray-200 shadow-sm">
                    <summary className="cursor-pointer list-none p-5 font-semibold text-gray-900 flex justify-between gap-4">
                      <h3 className="text-base md:text-lg m-0">{q}</h3>
                      <span className="text-primary transition-transform group-open:rotate-45 text-xl leading-none">+</span>
                    </summary>
                    <p className="px-5 pb-5 text-gray-600 leading-relaxed">{a}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          <BlogCtaEnd post={post} />

          {post.tags && (
            <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-gray-200">
              <Tag size={16} className="text-gray-400" />
              {post.tags.map((tag, i) => (
                <span key={i} className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Əlaqədar Məqalələr */}
          {relatedPosts.length > 0 && (
            <div className="mt-12 pt-8 border-t border-gray-200">
              <h2 className="text-2xl font-bold text-primary mb-6">Əlaqədar Məqalələr</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedPosts.map(rp => (
                  <Link 
                    key={rp.slug} 
                    to={`/blog/${rp.slug}`}
                    className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all group"
                  >
                    {rp.image && (
                      <div className="h-40 overflow-hidden">
                        <img src={webp(rp.image)} alt={rp.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                      </div>
                    )}
                    <div className="p-4">
                      <h3 className="font-bold text-primary group-hover:text-blue-600 transition-colors">{rp.title}</h3>
                      <span className="text-blue-600 text-sm font-semibold flex items-center gap-1 mt-2">
                        Oxu <ArrowRight size={14} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="mt-12 bg-primary text-white p-8 rounded-2xl text-center">
            <h3 className="text-2xl font-bold mb-3">Peşəkar marketinq xidmətinə ehtiyacınız var?</h3>
            <p className="text-gray-300 mb-6">Netra Marketing ilə əlaqə saxlayın və biznesinizi böyüdün!</p>
            <a href="https://wa.me/994519784946" target="_blank" rel="noopener noreferrer" className="inline-block bg-white text-primary px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors">
              WhatsApp-dan Yazın
            </a>
          </div>

          {/* <meta itemProp="author" content="Netra Marketing" /> */}
          {/* <meta itemProp="publisher" content="Netra Marketing" /> */}
        </div>
      </motion.article>
    </>
  );
};

export default BlogPost;
