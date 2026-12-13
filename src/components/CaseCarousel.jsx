import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { caseStudies, caseCard } from '../data/caseStudies';
import { webp } from '../utils/img';

/** Beyinix üslubunda: oxlarla sürüşən real iş nümunəsi kartları */
export const CaseCard = ({ c, className = '' }) => (
  <Link
    to={`/real-is-numuneleri/${c.slug}`}
    className={`group block rounded-2xl overflow-hidden border border-slate-400/25 bg-[#0b1640] hover:border-slate-200/60 transition-colors ${className}`}
  >
    <div className="aspect-[720/936] overflow-hidden">
      <img
        src={webp(caseCard(c.slug))}
        srcSet={`${webp(caseCard(c.slug)).replace('-card.webp', '-card-420.webp')} 420w, ${webp(caseCard(c.slug))} 720w`}
        sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 82vw"
        alt={`${c.name} — Netra Marketing SMM işi`}
        width="720"
        height="936"
        loading="lazy"
        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
      />
    </div>
    <div className="p-5 md:p-6">
      <h3 className="metal-text-soft text-2xl md:text-[1.7rem] font-extrabold leading-tight">{c.name}</h3>
      <p className="mt-2 text-slate-400">{c.industry}</p>
    </div>
  </Link>
);

const CaseCarousel = () => {
  const track = useRef(null);
  const scroll = (dir) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector('[data-card]');
    const step = card ? card.offsetWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <section className="relative bg-secondary text-white py-16 md:py-24 overflow-hidden" aria-label="Real iş nümunələri">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-5xl font-extrabold leading-tight max-w-3xl mx-auto">
          <span className="metal-text">Hər müştəri üçün ayrıca sistem qururuq</span>
        </h2>
        <p className="mt-4 text-sm md:text-base font-semibold uppercase tracking-[0.2em] text-slate-300">işlərimizə yaxından baxın</p>
      </div>

      <div className="relative mt-10 md:mt-14 container mx-auto px-4 md:px-16">
        <button
          type="button"
          onClick={() => scroll(-1)}
          aria-label="Əvvəlki iş nümunəsi"
          className="hidden md:flex absolute left-1 top-[38%] z-10 w-12 h-12 items-center justify-center rounded-full bg-white/10 border border-slate-300/40 backdrop-blur hover:bg-white/20 transition-colors"
        >
          <ChevronLeft />
        </button>
        <div
          ref={track}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {caseStudies.map((c) => (
            <div key={c.slug} data-card className="snap-start shrink-0 w-[82%] sm:w-[46%] lg:w-[31%]">
              <CaseCard c={c} />
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => scroll(1)}
          aria-label="Növbəti iş nümunəsi"
          className="hidden md:flex absolute right-1 top-[38%] z-10 w-12 h-12 items-center justify-center rounded-full bg-white/10 border border-slate-300/40 backdrop-blur hover:bg-white/20 transition-colors"
        >
          <ChevronRight />
        </button>
      </div>

      <div className="mt-10 text-center">
        <Link to="/real-is-numuneleri" className="inline-flex items-center gap-2 rounded-md px-7 py-3 font-semibold border border-slate-300/50 hover:border-white transition-colors">
          Bütün iş nümunələri <ChevronRight size={18} />
        </Link>
      </div>
    </section>
  );
};

export default CaseCarousel;
