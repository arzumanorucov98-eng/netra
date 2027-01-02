import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PackageCard from '../components/PackageCard';
import { pageDates, formatAzDate } from '../data/pageDates';
import PackageModal from '../components/PackageModal';
import { getPackages } from '../firebase/api';
import { getSnapshot } from '../firebase/snapshot';
import { Helmet } from 'react-helmet-async';
import { packagesIntro, packagesComparison, packagesWhoFor, packagesFaq } from '../data/packagesGuide';

import { packagesData as firestoreFallback } from '../data/content';
import { mergePackages, DEFAULT_MONTHS } from '../data/smmPackages';

const staticPackages = mergePackages(firestoreFallback);
import PackageBuilder from '../components/PackageBuilder';
import GreetingAudio from '../components/GreetingAudio';
import { processSteps } from '../data/siteExtras';

// Yalnız /paketler səhifəsində (Ana səhifədəki bölmədə yox) göstərilən izah, müqayisə və FAQ
const PackagesGuide = () => (
  <div className="max-w-5xl mx-auto mt-20 space-y-16 text-gray-700">
    <Helmet defer={false}>
      <script type="application/ld+json">{JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: packagesFaq.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
      })}</script>
    </Helmet>

    <section>
      <h2 className="text-2xl md:text-3xl font-bold text-primary mb-5">SMM paketlərinə nə daxildir?</h2>
      <p className="text-lg leading-relaxed">{packagesIntro}</p>
    </section>

    <section>
      <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6">SMM paketlərinin müqayisəsi</h2>
      <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm md:text-base">
          <caption className="sr-only">Görün, Seçil, Parla və Ulduz paketlərinin aylıq tərkibi</caption>
          <thead className="bg-primary text-white">
            <tr>
              <th scope="col" className="p-4">Paket</th>
              {packagesComparison.columns.map((c) => (
                <th key={c} scope="col" className="p-4">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {packagesComparison.rows.map((row) => (
              <tr key={row.label} className="border-t border-gray-100">
                <th scope="row" className="p-4 font-semibold text-gray-900">{row.label}</th>
                {row.values.map((v, i) => (
                  <td key={i} className="p-4">{v}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-gray-500">Reklam büdcəsi bütün paketlərdə ayrıca ödənilir.</p>
    </section>

    <section>
      <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6">İş necə başlayır: 5 addım</h2>
      <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {processSteps.map((s, i) => (
          <li key={s.title} className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
            <span className="inline-flex w-9 h-9 items-center justify-center rounded-full bg-primary text-white font-bold mb-3" aria-hidden="true">{i + 1}</span>
            <h3 className="font-bold text-gray-900 mb-1">{s.title}</h3>
            <p className="text-sm">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>

    <section>
      <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6">Hansı paket sizə uyğundur?</h2>
      <ul className="space-y-4">
        {packagesWhoFor.map((item) => (
          <li key={item.name} className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-1">{item.name}</h3>
            <p>{item.text}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4">
        Paketlərdəki işin necə qurulduğunu <Link to="/smm-xidmeti" className="text-primary font-semibold underline">SMM xidməti</Link> səhifəsində, nəticələri isə <Link to="/real-is-numuneleri" className="text-primary font-semibold underline">real iş nümunələrində</Link> görə bilərsiniz.
      </p>
    </section>

    <section>
      <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6">SMM paketləri haqqında tez-tez verilən suallar</h2>
      <div className="space-y-4">
        {packagesFaq.map(({ question, answer }) => (
          <div key={question} className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-2">{question}</h3>
            <p>{answer}</p>
          </div>
        ))}
      </div>
    </section>
  </div>
);

const Packages = ({ asSection = false }) => {
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [packagesData, setPackagesData] = useState(() => {
    const snap = getSnapshot('packages');
    return snap?.length ? mergePackages([...snap].sort((a, b) => (a.order || 0) - (b.order || 0))) : staticPackages;
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;
    
    // Timeout to prevent infinite loading if Firebase hangs (e.g. network issues)
    const timer = setTimeout(() => {
      if (isMounted) setLoading(false);
    }, 3000);

    getPackages().then(data => {
      if (!isMounted) return;
      clearTimeout(timer);
      if (data && data.length > 0) {
        const sorted = data.sort((a, b) => (a.order || 0) - (b.order || 0));
        setPackagesData(mergePackages(sorted));
      } else {
        setPackagesData(staticPackages);
      }
      setLoading(false);
    }).catch(error => {
      if (!isMounted) return;
      clearTimeout(timer);
      console.error("Paketləri yükləyərkən xəta baş verdi:", error);
      setPackagesData(staticPackages);
      setLoading(false);
    });

    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, []);

  if (loading) {
    return (
      <div className="py-32 min-h-screen bg-light flex flex-col items-center justify-center">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full mb-6 shadow-lg"
        />
        <motion.h3 
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="text-xl font-bold text-primary"
        >
          Paketlər Yüklənir...
        </motion.h3>
      </div>
    );
  }

  // When embedded inside Home (asSection=true) use h2 to avoid duplicate H1
  const HeadingTag = asSection ? 'h2' : 'h1';

  return (
    <div className="py-20 bg-light min-h-screen">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <HeadingTag className="text-4xl md:text-5xl font-bold text-primary mb-6">SMM Paketləri və Qiymətləri</HeadingTag>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-gray-600">
            Biznesinizin ehtiyaclarına uyğun ən ideal paketi seçin və böyüməyə başlayın.
          </p>
          {!asSection && (
            <p className="mt-3 text-gray-600">
              Paketlərə nə daxildir və hansını seçmək lazımdır — <Link to="/smm-xidmeti" className="text-primary font-semibold underline">SMM xidməti haqqında ətraflı</Link>.
            </p>
          )}
          {!asSection && (
            <GreetingAudio label="Səsli təqdimatı dinləyin" className="mt-5 px-5 py-2.5 text-sm text-primary bg-white border border-primary/30 hover:border-primary" />
          )}
          {!asSection && (
            <p className="mt-2 text-sm text-gray-500">Qiymətlər son dəfə yeniləndi: <time dateTime={pageDates['/paketler']}>{formatAzDate(pageDates['/paketler'])}</time></p>
          )}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {packagesData.filter((p) => p.smm).map((pkg, index) => (
            <PackageCard
              key={pkg.id}
              pkg={pkg}
              index={index}
              onSelect={(months) => setSelectedPackage({ pkg, months: typeof months === 'number' ? months : DEFAULT_MONTHS })}
            />
          ))}
        </div>
        <p className="text-center text-sm text-gray-500 mt-6">Qiymətlər hər paketin "Qiymət və detallar" bölməsindədir: 3 aylıq planda 10%, 6 aylıq planda 15% endirim, 3 aylıq plan tövsiyə olunur. Reklam büdcəsi ayrıca ödənilir.</p>

        {packagesData.some((p) => !p.smm) && (
          <>
            <h2 className="text-2xl md:text-3xl font-bold text-primary text-center mt-20 mb-8">Ayrıca xidmətlər</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {packagesData.filter((p) => !p.smm).map((pkg, index) => (
                <PackageCard
                  key={pkg.id}
                  pkg={pkg}
                  index={index}
                  onSelect={(months) => setSelectedPackage({ pkg, months: typeof months === 'number' ? months : DEFAULT_MONTHS })}
                />
              ))}
            </div>
          </>
        )}

        {!asSection && <PackageBuilder />}
        {!asSection && <PackagesGuide />}
      </div>

      <AnimatePresence>
        {selectedPackage && (
          <PackageModal 
            pkg={selectedPackage.pkg}
            months={selectedPackage.months}
            onClose={() => setSelectedPackage(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Packages;
