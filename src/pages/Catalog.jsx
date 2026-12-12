import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { categories, websitesData as staticWebsitesData } from '../data/catalogData';
import WebsiteCard from '../components/WebsiteCard';
import { getWebsites } from '../firebase/api';
import { getSnapshot } from '../firebase/snapshot';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { pageDates, formatAzDate } from '../data/pageDates';
import { catalogTypes, catalogIncluded, catalogFaq } from '../data/catalogGuide';

const sortWebsites = (data) => [...(data || [])].sort((a, b) => (a.order || 0) - (b.order || 0));

// Kataloqun altında izah, sayt növləri və FAQ (qiymətlər yalnız kartlarda)
const CatalogGuide = () => (
  <div className="max-w-4xl mx-auto mt-20 space-y-14 text-gray-700">
    <Helmet defer={false}>
      <script type="application/ld+json">{JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: catalogFaq.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
      })}</script>
    </Helmet>

    <section>
      <h2 className="text-2xl md:text-3xl font-bold text-secondary mb-5">Kataloqdan sayt sifarişi necə işləyir?</h2>
      <p className="text-lg leading-relaxed">
        Kataloqdakı hər sayt demosu açılan hazır şablondur. Bəyəndiyiniz şablonu demo olaraq açıb baxırsınız və kartın üzərindən sifariş verirsiniz.
        Qiymət hər şablonun kartında yazılıb.
        Ətraflı məlumat <Link to="/xidmetlerimiz/veb-saytlarin-hazirlanmasi" className="text-primary font-semibold underline">veb sayt hazırlanması xidməti</Link> səhifəsindədir.
      </p>
    </section>

    <section>
      <h2 className="text-2xl md:text-3xl font-bold text-secondary mb-6">Hansı saytları hazırlayırıq?</h2>
      <ul className="grid md:grid-cols-2 gap-4">
        {catalogTypes.map((t) => (
          <li key={t.name} className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-1">{t.name}</h3>
            <p>{t.text}</p>
          </li>
        ))}
      </ul>
    </section>

    <section>
      <h2 className="text-2xl md:text-3xl font-bold text-secondary mb-5">Hər saytda nə olur?</h2>
      <ul className="list-disc pl-6 space-y-2">
        {catalogIncluded.map((item) => <li key={item}>{item}</li>)}
      </ul>
      <p className="mt-4">
        Sayt hazır olandan sonra Google-da görünməsi üçün <Link to="/xidmetlerimiz/seo-geo-xidmeti" className="text-primary font-semibold underline">SEO və GEO xidmətindən</Link> istifadə edə bilərsiniz.
      </p>
    </section>

    <section>
      <h2 className="text-2xl md:text-3xl font-bold text-secondary mb-6">Sayt sifarişi haqqında tez-tez verilən suallar</h2>
      <div className="space-y-4">
        {catalogFaq.map(({ question, answer }) => (
          <div key={question} className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-2">{question}</h3>
            <p>{answer}</p>
          </div>
        ))}
      </div>
    </section>
  </div>
);

const Catalog = () => {
  const [selectedCategory, setSelectedCategory] = useState("Bütün");
  const [websitesData, setWebsitesData] = useState(() => {
    const snap = getSnapshot('websites');
    return snap ? sortWebsites(snap) : staticWebsitesData;
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getWebsites()
      .then(data => {
        const sortedData = sortWebsites(data);
        setWebsitesData(sortedData);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching websites:", err);
        setLoading(false);
      });
  }, []);

  const filteredWebsites = selectedCategory === "Bütün" 
    ? websitesData 
    : websitesData.filter(site => site.category === selectedCategory);

  if (loading) {
    return <div className="py-24 text-center text-xl text-primary font-bold">Yüklənir...</div>;
  }

  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-secondary mb-6 tracking-tight">
            Veb Saytlar Kataloqu
          </h1>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Biznesiniz üçün ən uyğun, müasir və sürətli veb sayt şablonunu seçin.
            Bəyəndiyiniz saytı demo olaraq incələyin və bir kliklə sifariş verin.
          </p>
          <p className="text-sm text-gray-500">Son yenilənmə: <time dateTime={pageDates['/kataloq']}>{formatAzDate(pageDates['/kataloq'])}</time></p>
        </div>

        {/* Categories Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-primary text-white shadow-md shadow-primary/20 scale-105"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filteredWebsites.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="text-2xl font-bold text-secondary mb-2">Heç bir sayt tapılmadı</h3>
            <p className="text-gray-500">Bu kateqoriya üçün yaxın zamanda yeni saytlar əlavə ediləcək.</p>
          </div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence>
              {filteredWebsites.map((website) => (
                <motion.div
                  key={website.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <WebsiteCard website={website} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        <CatalogGuide />
      </div>
    </div>
  );
};

export default Catalog;
