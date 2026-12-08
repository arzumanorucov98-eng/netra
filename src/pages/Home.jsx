import { useState, useEffect } from 'react';
import { homeFaq } from '../data/faq';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, BarChart3, TrendingUp, Users, Target } from 'lucide-react';
import { aboutText, servicesList, partners } from '../data/content';
import { getPartners, getServices } from '../firebase/api';
import HeroVisual from '../components/HeroVisual';


const Home = () => {
  const [firebasePartners, setFirebasePartners] = useState(partners);
  const [firebaseServices, setFirebaseServices] = useState(servicesList);
  useEffect(() => {
    getPartners().then(data => {
      if (data && data.length > 0) {
        setFirebasePartners(data);
      }
    }).catch(err => console.error("Partnyorlar yüklənərkən xəta:", err));

    getServices().then(data => {
      if (data && data.length > 0) {
        setFirebaseServices(data.sort((a, b) => (a.order || 0) - (b.order || 0)));
      }
    }).catch(err => console.error("Xidmətlər yüklənərkən xəta:", err));
  }, []);

  const displayPartners = firebasePartners.length > 0 ? firebasePartners : partners;
  return (
    <div className="flex flex-col">
      <section
        aria-label="Əsas Banner"
        className="relative w-full overflow-hidden bg-gradient-to-br from-[#0b1230] via-secondary to-primary text-white"
      >
        {/* Dekorativ işıq ləkələri */}
        <div className="absolute -top-32 -right-32 w-[28rem] h-[28rem] rounded-full bg-accent/30 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-40 -left-24 w-[24rem] h-[24rem] rounded-full bg-blue-400/20 blur-3xl" aria-hidden="true" />

        <div className="container mx-auto px-4 relative z-10 pt-28 pb-16 md:pt-36 md:pb-24 grid md:grid-cols-2 gap-12 md:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center md:text-left"
          >
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-xs md:text-sm mb-5">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Bakıda SMM və Rəqəmsal Marketinq Agentliyi
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold leading-tight">
              Sosial mediadan sizə{' '}
              <span className="bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">müştəri gətiririk</span>
            </h1>
            <div className="mt-4 text-lg md:text-xl text-blue-100 min-h-[32px]" aria-hidden="true">
              <TypeAnimation
                sequence={[
                  'Instagram və TikTok idarəçiliyi', 2000,
                  'Target reklam — 200 AZN/ay-dan', 2000,
                  'Reels, video çəkiliş və dizayn', 2000,
                  'Satış gətirən veb saytlar', 2000,
                ]}
                wrapper="span"
                speed={55}
                repeat={Infinity}
              />
            </div>
            <p className="mt-4 text-base md:text-lg text-blue-100/90 max-w-xl mx-auto md:mx-0">
              Kontent, reklam və satış strategiyasını A-dan Z-yə biz idarə edirik — siz isə gələn müraciətlərə cavab verirsiniz.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
              <a
                href="https://wa.me/994519784946?text=Salam%2C%20biznesim%20%C3%BC%C3%A7%C3%BCn%20pulsuz%20konsultasiya%20almaq%20ist%C9%99yir%C9%99m"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-7 py-4 rounded-full shadow-lg shadow-green-900/30 transition-colors"
              >
                Pulsuz konsultasiya al <ArrowRight size={18} />
              </a>
              <Link
                to="/paketler"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-7 py-4 rounded-full transition-colors"
              >
                Paketlərə bax — 200 AZN-dən
              </Link>
            </div>

            <ul className="mt-8 grid grid-cols-3 gap-3 max-w-md mx-auto md:mx-0 text-left">
              {[
                ['5 il', 'təcrübə'],
                [`${displayPartners.length}+`, 'əməkdaşlıq edən şirkət'],
                ['A-dan Z-yə', 'tam idarəçilik'],
              ].map(([v, l]) => (
                <li key={l} className="bg-white/5 border border-white/10 rounded-xl p-3">
                  <div className="text-base sm:text-lg md:text-xl font-extrabold whitespace-nowrap">{v}</div>
                  <div className="text-[11px] md:text-xs text-blue-200 leading-snug">{l}</div>
                </li>
              ))}
            </ul>
          </motion.div>

          <div className="flex justify-center md:justify-end md:pr-10">
            <HeroVisual />
          </div>
        </div>

        {/* Etibar zolağı: real partnyorlar */}
        {displayPartners.length > 0 && (
          <div className="relative z-10 border-t border-white/10 bg-black/10">
            <div className="container mx-auto px-4 py-5 flex flex-col md:flex-row items-center gap-4">
              <span className="text-xs uppercase tracking-widest text-blue-200 shrink-0">Bizə etibar edənlər</span>
              <div className="flex flex-wrap justify-center md:justify-start gap-3">
                {displayPartners.slice(0, 8).map((p) => (
                  <img
                    key={p.name}
                    src={p.logo}
                    alt={p.name}
                    title={p.name}
                    width="44"
                    height="44"
                    loading="lazy"
                    className="w-11 h-11 rounded-full object-cover bg-white ring-2 ring-white/20"
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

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
                    to={`/xidmetlerimiz/${service.slug}`}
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
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6 max-w-6xl mx-auto">
            {displayPartners.map((partner, index) => {
              const linkUrl = partner.link || partner.instagram;
              const hasLink = linkUrl && linkUrl !== "#";
              return (
              <motion.a
                key={index}
                href={hasLink ? linkUrl : undefined}
                target={hasLink ? "_blank" : undefined}
                rel={hasLink ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className={`group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-primary/30 hover:-translate-y-1.5 transition-all duration-300 p-6 flex flex-col items-center ${hasLink ? 'cursor-pointer' : 'cursor-default'}`}
              >
                <div className="w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden ring-4 ring-gray-50 group-hover:ring-primary/20 transition-all duration-300 bg-white mb-4">
                  {partner.logo && (
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      width="112"
                      height="112"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-300"
                      onError={(e) => e.target.style.opacity = 0}
                    />
                  )}
                </div>
                <h3 className="text-sm md:text-base font-semibold text-gray-800 leading-tight">{partner.name}</h3>
                {partner.category && (
                  <p className="text-xs text-gray-500 mt-1">{partner.category}</p>
                )}
              </motion.a>
              );
            })}
          </div>
        </div>
      </section>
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
        </div>
      </section>
    </div>
  );
};

export default Home;
