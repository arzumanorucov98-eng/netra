import { useState, useEffect } from 'react';
import { homeFaq } from '../data/faq';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, BarChart3, TrendingUp, Users, Target } from 'lucide-react';
import { aboutText, servicesList, partners } from '../data/content';
import { getPartners, getServices } from '../firebase/api';
import { getSnapshot } from '../firebase/snapshot';

const sortServices = (list) => list.sort((a, b) => (a.order || 0) - (b.order || 0));
import ParticleNetwork from '../components/ParticleNetwork';
import CaseCarousel from '../components/CaseCarousel';
import { enrichPartners } from '../data/partnerLinks';
import { mergeServices, serviceHref } from '../data/serviceSeo';
import { webp } from '../utils/img';
import { pageDates, formatAzDate } from '../data/pageDates';
import CallbackForm from '../components/CallbackForm';
import { waLink } from '../utils/wa';
import { caseStudies } from '../data/caseStudies';
import ProblemForm from '../components/ProblemForm';
import { SeoGeoBanner, StatsBlock, SocialBlock, ReviewsBlock } from '../components/HomeSections';


const Home = () => {
  // Prerender olunmuş səhifədə Firestore məlumatı artıq var, ilk render onunla olur
  const [firebasePartners, setFirebasePartners] = useState(() => {
    const snap = getSnapshot('partners');
    return snap?.length ? snap : partners;
  });
  const [firebaseServices, setFirebaseServices] = useState(() => {
    const snap = getSnapshot('services');
    return snap?.length ? sortServices(mergeServices(snap, servicesList)) : mergeServices([], servicesList);
  });
  useEffect(() => {
    getPartners().then(data => {
      if (data && data.length > 0) {
        setFirebasePartners(data);
      }
    }).catch(err => console.error("Partnyorlar yüklənərkən xəta:", err));

    getServices().then(data => {
      if (data && data.length > 0) {
        setFirebaseServices(sortServices(mergeServices(data, servicesList)));
      }
    }).catch(err => console.error("Xidmətlər yüklənərkən xəta:", err));
  }, []);

  const displayPartners = enrichPartners(firebasePartners.length > 0 ? firebasePartners : partners);
  return (
    <div className="flex flex-col">
      <section
        aria-label="Əsas Banner"
        className="relative w-full overflow-hidden bg-gradient-to-b from-secondary via-primary to-secondary text-slate-100"
      >
        <ParticleNetwork />

        <div className="container mx-auto px-4 relative z-10 pt-28 pb-8 md:pt-36 md:pb-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight max-w-4xl mx-auto"
          >
            <span className="metal-text-soft">Sosial mediadan sizə </span>
            <span className="metal-text">müştəri gətiririk</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 text-base md:text-lg text-slate-300 max-w-2xl mx-auto"
          >
            Kontent, reklam və satış strategiyasını tam olaraq biz idarə edirik. Siz yalnız gələn müraciətlərə cavab verirsiniz.
          </motion.p>

          <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://wa.me/994519784946?text=Salam%2C%20biznesim%20%C3%BC%C3%A7%C3%BCn%20pulsuz%20konsultasiya%20almaq%20ist%C9%99yir%C9%99m"
              data-cta="home_hero"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md px-8 py-4 font-semibold text-secondary bg-gradient-to-b from-white via-slate-100 to-slate-300 border border-slate-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_24px_rgba(0,0,0,0.35)] hover:to-slate-200 transition-colors"
            >
              Pulsuz konsultasiya al <ArrowRight size={18} />
            </a>
            <Link
              to="/paketler"
              className="inline-flex items-center justify-center gap-2 rounded-md px-8 py-4 font-semibold text-slate-200 border border-slate-300/50 hover:border-slate-100 hover:text-white transition-colors"
            >
              Paketlər 200 AZN-dən
            </Link>
          </div>
        </div>

        {/* Müştərilərimiz: sonsuz sürüşən loqolar */}
        {displayPartners.length > 0 && (
          <div className="relative z-10 pb-10 md:pb-14">
            <p className="text-center text-xs uppercase tracking-[0.25em] text-slate-400 mb-5">Müştərilərimiz</p>
            <div className="logo-marquee overflow-hidden">
              <div className="logo-marquee__track flex w-max gap-6 md:gap-8">
                {[...displayPartners, ...displayPartners].map((p, i) => (
                  <a
                    key={`${p.name}-${i}`}
                    href={p.instagram && p.instagram !== '#' ? p.instagram : undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={i >= displayPartners.length ? -1 : undefined}
                    className="shrink-0 rounded-full p-[3px] bg-gradient-to-br from-white via-slate-300 to-slate-500 shadow-lg hover:scale-105 transition-transform"
                    aria-hidden={i >= displayPartners.length ? 'true' : undefined}
                    aria-label={i < displayPartners.length ? `${p.name} Instagram səhifəsi` : undefined}
                  >
                    <img
                      src={webp(p.logo)}
                      alt={`${p.name} loqosu`}
                      title={p.name}
                      width="88"
                      height="88"
                      loading="lazy"
                      className="w-[72px] h-[72px] md:w-[88px] md:h-[88px] rounded-full object-cover bg-white"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      <CaseCarousel />

      <StatsBlock clients={displayPartners.length} cases={caseStudies.length} services={firebaseServices.length} />

      {/* Services Section */}
      <section className="pt-6 pb-12 md:py-12 bg-gray-50" aria-label="Xidmətlərimiz">
        <div className="container mx-auto px-4">
          <div className="text-center mb-6 md:mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-3">Xidmətlərimiz</h2>
            <p className="text-base md:text-xl text-gray-600 max-w-2xl mx-auto">Biznesinizi onlayn dünyada zirvəyə daşıyacaq peşəkar həllər.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {firebaseServices.map((service, index) => (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-primary rounded-2xl shadow-lg hover:shadow-2xl transition-all p-6 flex flex-col h-full group"
              >
                <div className="flex-grow">
                  <h3 className="text-xl font-bold text-white mb-3 leading-tight">{service.title}</h3>
                  <p className="text-blue-100 text-sm mb-4 line-clamp-3 leading-relaxed">{service.description}</p>
                </div>
                
                <div className="mt-4 pt-4 border-t border-white/10">
                  <Link 
                    to={serviceHref(service.slug)}
                    className="flex items-center justify-between w-full text-white font-medium hover:text-blue-200 transition-colors"
                    aria-label={`${service.title} haqqında ətraflı`}
                  >
                    <span>Ətraflı oxu</span>
                    <ArrowRight className="w-5 h-5 transform group-hover:translate-x-2 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      <SeoGeoBanner />

      {/* Brief About Section */}
      <section className="py-20 bg-white" aria-label="Haqqımızda">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="md:w-1/2"
            >
              <h2 className="text-4xl font-bold text-primary mb-6">Netra Marketing Kimdir?</h2>
              <div className="space-y-4 text-lg text-gray-700">
                <p>{aboutText[0]}</p>
                <p>{aboutText[1]}</p>
              </div>
              <Link to="/haqqimizda" className="inline-flex items-center mt-6 text-blue-600 font-semibold hover:text-blue-800 transition-colors">
                Daha ətraflı <ArrowRight className="ml-1" size={16} />
              </Link>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="md:w-1/2"
            >
              <div className="bg-white p-8 rounded-2xl shadow-xl">
                <h3 className="text-2xl font-bold text-primary mb-6">Niyə Biz?</h3>
                <ul className="space-y-4">
                  {[
                    "5 illik peşəkar təcrübə",
                    "Davamlı satış gətirən strategiyalar",
                    "A-dan Z-yə tam idarəçilik",
                    "Süni intellekt dəstəkli yenilikçi həllər"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center text-gray-700">
                      <CheckCircle className="text-green-500 mr-3" size={24} />
                      <span className="text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20 md:py-24 bg-gradient-to-b from-white to-gray-50" aria-label="Partnyorlar">
        <div className="container mx-auto px-4 text-center">
          <span className="inline-block px-4 py-1.5 mb-4 text-xs font-semibold tracking-widest uppercase text-primary bg-primary/10 rounded-full">
            Partnyorlarımız
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Bizimlə Əməkdaşlıq Edən Şirkətlər</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-14">
            Müxtəlif sahələrdən olan brendlər rəqəmsal inkişafını Netra Marketing-ə etibar edir.
          </p>
          <Link to="/real-is-numuneleri" className="inline-flex items-center gap-2 -mt-8 mb-12 text-primary font-semibold underline underline-offset-4">
            Onlar üçün nə etdiyimizə baxın <ArrowRight size={18} />
          </Link>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6 max-w-6xl mx-auto">
            {displayPartners.map((partner, index) => {
              const linkUrl = partner.link || partner.instagram;
              const hasLink = linkUrl && linkUrl !== "#";
              return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className={`group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-primary/30 hover:-translate-y-1.5 transition-all duration-300 p-6 flex flex-col items-center`}
              >
                <a
                  href={hasLink ? linkUrl : undefined}
                  target={hasLink ? "_blank" : undefined}
                  rel={hasLink ? "noopener noreferrer" : undefined}
                  aria-label={hasLink ? `${partner.name} Instagram səhifəsi` : undefined}
                  className={`block w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden ring-4 ring-gray-50 group-hover:ring-primary/20 transition-all duration-300 bg-white mb-4 ${hasLink ? 'cursor-pointer' : 'cursor-default'}`}
                >
                  {partner.logo && (
                    <img
                      src={webp(partner.logo)}
                      alt={partner.name}
                      width="112"
                      height="112"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-300"
                      onError={(e) => e.target.style.opacity = 0}
                    />
                  )}
                </a>
                <h3 className="text-sm md:text-base font-semibold text-gray-800 leading-tight">{partner.name}</h3>
                {partner.category && (
                  <p className="text-xs text-gray-500 mt-1">{partner.category}</p>
                )}
              </motion.div>
              );
            })}
          </div>
        </div>
      </section>
      {/* Probleminizi yazın */}
      <section className="py-16 md:py-20 bg-light" aria-label="Probleminizi yazın">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-3">Probleminizi yazın, yolunu göstərək</h2>
            <p className="text-gray-600 text-lg">Satış, reklam və ya səhifə ilə bağlı nə işləmirsə, seçin və ya yazın. Müraciətiniz WhatsApp-a gəlir.</p>
          </div>
          <ProblemForm location="home_problem_form" />
        </div>
      </section>

      <ReviewsBlock />

      <SocialBlock />

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50" aria-label="Tez-tez Verilən Suallar (FAQ)">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Tez-tez Verilən Suallar</h2>
            <p className="text-lg text-gray-600">SMM, rəqəmsal marketinq və xidmətlərimiz haqqında ən çox verilən suallar və cavabları.</p>
          </div>
          <div className="space-y-4">
            {homeFaq.map((faq, idx) => (
              <details key={idx} className="group bg-white rounded-xl shadow-sm border border-gray-200 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer items-center justify-between gap-1.5 p-6 text-gray-900 font-semibold hover:text-blue-600 transition-colors">
                  <h3 className="text-lg md:text-xl font-semibold m-0">{faq.q}</h3>
                  <span className="shrink-0 rounded-full bg-blue-50 p-1.5 text-blue-600 sm:p-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 shrink-0 transition duration-300 group-open:-rotate-45" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                    </svg>
                  </span>
                </summary>
                <div className="px-6 pb-6 text-gray-600 leading-relaxed text-base md:text-lg">
                  <p>{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-gray-500">Son yenilənmə: <time dateTime={pageDates['/']}>{formatAzDate(pageDates['/'])}</time></p>
        </div>
      </section>

      {/* Son təklif: səhifə FAQ ilə bitməsin */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-secondary via-primary to-secondary text-white" aria-label="Pulsuz səhifə analizi">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold">Səhifənizə pulsuz baxaq</h2>
          <p className="mt-4 text-slate-200 text-base md:text-lg">
            Instagram və ya TikTok səhifənizin linkini göndərin. Nəyin işlədiyini, nəyin müştəri itirdiyini və sizə hansı paketin uyğun olduğunu deyək.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={waLink('Salam, səhifəmə pulsuz baxmağınızı istəyirəm. Linki göndərirəm:')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md px-8 py-4 font-semibold text-secondary bg-gradient-to-b from-white via-slate-100 to-slate-300 border border-slate-300"
            >
              Linki WhatsApp-a göndər <ArrowRight size={18} />
            </a>
            <Link to="/paketler" className="inline-flex items-center justify-center gap-2 rounded-md px-8 py-4 font-semibold text-slate-200 border border-slate-300/50 hover:border-slate-100 hover:text-white transition-colors">
              Paketlərə bax
            </Link>
          </div>
          <div className="mt-10 pt-8 border-t border-white/15 text-left max-w-2xl mx-auto">
            <CallbackForm topic="Pulsuz səhifə analizi" location="home_end_form" dark />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
