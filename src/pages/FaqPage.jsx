import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import PageHero from '../components/PageHero';
import { homeFaq } from '../data/faq';
import { packagesFaq } from '../data/packagesGuide';
import { extraFaq } from '../data/siteExtras';
import { waLink } from '../utils/wa';

// Bütün suallar bir yerdə: ümumi, paketlər, iş qaydası
const groups = [
  { title: 'Netra Marketing və xidmətlər', items: homeFaq.filter((f) => !extraFaq.some((x) => x.q === f.q)) },
  { title: 'Paketlər və qiymətlər', items: packagesFaq.map(({ question, answer }) => ({ q: question, a: answer })) },
  { title: 'Əlaqə və iş qaydası', items: extraFaq },
];

const FaqPage = () => (
  <div className="bg-light">
    <Helmet defer={false}>
      <script type="application/ld+json">{JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: groups.flatMap((g) => g.items).map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      })}</script>
    </Helmet>
    <PageHero title="Tez-tez verilən suallar" text="SMM, reklam, paketlər və Netra ilə işləmək haqqında ən çox soruşulan suallar." />
    <div className="container mx-auto px-4 max-w-4xl py-16 space-y-14">
      {groups.map((g) => (
        <section key={g.title}>
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6">{g.title}</h2>
          <div className="space-y-3">
            {g.items.map((f) => (
              <details key={f.q} className="group bg-white rounded-xl border border-gray-200 shadow-sm [&_summary::-webkit-details-marker]:hidden">
                <summary className="cursor-pointer p-5 font-semibold text-gray-900 flex justify-between gap-3">
                  <h3 className="text-lg m-0">{f.q}</h3><span className="text-primary text-2xl leading-none group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
                </summary>
                <p className="px-5 pb-5 text-gray-600 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      ))}
      <div className="text-center bg-white rounded-2xl border border-gray-200 p-8">
        <h2 className="text-2xl font-bold text-primary">Sualınızın cavabını tapmadınız?</h2>
        <p className="mt-2 text-gray-600">WhatsApp-dan yazın və ya <Link to="/elaqe" className="text-primary underline font-semibold">Əlaqə səhifəsinə</Link> keçin.</p>
        <a href={waLink('Salam, saytınızın FAQ səhifəsindən yazıram. Sualım var:')} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex rounded-lg px-8 py-3.5 font-semibold text-white bg-green-600 hover:bg-green-700">Sual ver</a>
      </div>
    </div>
  </div>
);

export default FaqPage;
