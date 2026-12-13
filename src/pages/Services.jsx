import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { servicesList as baseServices } from '../data/content';
import { mergeServices, serviceHref } from '../data/serviceSeo';
import { Helmet } from 'react-helmet-async';
import { pageDates, formatAzDate } from '../data/pageDates';
import { servicesIntro, servicesByGoal, servicesFaq } from '../data/servicesGuide';
import { processSteps } from '../data/siteExtras';

const servicesList = mergeServices([], baseServices);
import { CheckCircle2, ArrowRight } from 'lucide-react';

// Kartların altında: məqsədə görə seçim, iş prosesi və FAQ (Google və AI cavabları üçün məzmun)
const ServicesGuide = () => {
  const titleOf = (slug) => servicesList.find((s) => s.slug === slug)?.title || slug;
  const updated = pageDates['/xidmetlerimiz'];
  return (
    <div className="max-w-4xl mx-auto mt-20 space-y-14 text-gray-700">
      <Helmet defer={false}>
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: servicesFaq.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Netra Marketing xidmətləri',
          itemListElement: servicesList.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.title, url: `https://netramarketing.az${serviceHref(s.slug)}` })),
        })}</script>
      </Helmet>

      <section>
        <h2 className="text-2xl md:text-3xl font-bold text-secondary mb-5">Netra Marketing hansı xidmətləri göstərir?</h2>
        <p className="text-lg leading-relaxed">{servicesIntro}</p>
      </section>

      <section>
        <h2 className="text-2xl md:text-3xl font-bold text-secondary mb-6">Hansı xidmət sizə uyğundur?</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {servicesByGoal.map((g) => (
            <div key={g.goal} className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-2">{g.goal}</h3>
              <p className="mb-3">{g.text}</p>
              <ul className="space-y-1">
                {g.slugs.map((slug) => (
                  <li key={slug}>
                    <Link to={serviceHref(slug)} className="text-primary font-semibold underline">{titleOf(slug)}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-4">
          Hazır paketləri müqayisə etmək və ya öz paketinizi yığmaq üçün <Link to="/paketler" className="text-primary font-semibold underline">Paketlər</Link> səhifəsinə baxın.
        </p>
      </section>

      <section>
        <h2 className="text-2xl md:text-3xl font-bold text-secondary mb-6">Necə işləyirik?</h2>
        <ol className="space-y-3">
          {processSteps.map((step, i) => (
            <li key={step.title} className="flex gap-4 bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white font-bold flex items-center justify-center">{i + 1}</span>
              <div>
                <h3 className="font-bold text-gray-900">{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="text-2xl md:text-3xl font-bold text-secondary mb-6">Xidmətlər haqqında tez-tez verilən suallar</h2>
        <div className="space-y-4">
          {servicesFaq.map(({ question, answer }) => (
            <div key={question} className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-2">{question}</h3>
              <p>{answer}</p>
            </div>
          ))}
        </div>
      </section>

      {updated && <p className="text-sm text-gray-500">Son yenilənmə: <time dateTime={updated}>{formatAzDate(updated)}</time></p>}
    </div>
  );
};

const Services = () => {
  return (
    <div className="py-20 bg-light min-h-screen">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">Xidmətlərimiz</h1>
          <div className="w-24 h-1 bg-blue-500 mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-gray-600">
            Biznesinizin rəqəmsal dünyada inkişafı üçün tam əhatəli xidmətlər təklif edirik.
          </p>
        </motion.div>

        <h2 className="sr-only">Bütün xidmətlər</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {servicesList.map((service, index) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -5 }}
            >
              <Link 
                to={serviceHref(service.slug)}
                className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 flex items-start space-x-4 hover:shadow-xl transition-all block h-full group"
              >
                <div className="bg-blue-50 p-3 rounded-full text-blue-600 flex-shrink-0">
                  <CheckCircle2 size={24} />
                </div>
                <div className="flex-1 pt-1">
                  <h3 className="text-lg font-bold text-primary group-hover:text-blue-600 transition-colors">{service.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">{service.description}</p>
                  <span className="text-blue-600 text-sm font-semibold flex items-center gap-1 mt-3 group-hover:gap-2 transition-all">
                    Ətraflı <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <ServicesGuide />
      </div>
    </div>
  );
};

export default Services;
