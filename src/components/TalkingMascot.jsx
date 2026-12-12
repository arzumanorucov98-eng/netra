import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import GreetingAudio, { useGreetingAvailable } from './GreetingAudio';

const HIDE_KEY = 'netra_mascot_hidden_until';
const HIDE_DAYS = 7;

// Danışan köməkçi: bir neçə saniyədən sonra sol aşağıda çıxır, səsli salamı oxuda bilir.
// Bağlansa, 7 gün görünmür. Səs faylı yoxdursa, heç görünmür.
const TalkingMascot = () => {
  const { pathname } = useLocation();
  const audioReady = useGreetingAvailable();
  const [open, setOpen] = useState(false);
  const [talking, setTalking] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || window.__PRERENDER_INJECTED !== undefined) return;
    try {
      if (Number(localStorage.getItem(HIDE_KEY) || 0) > Date.now()) return;
    } catch { /* localStorage bağlıdır */ }
    const t = setTimeout(() => setOpen(true), 6000);
    return () => clearTimeout(t);
  }, []);

  if (!open || !audioReady || pathname.startsWith('/admin') || pathname === '/paketler') return null;

  const close = () => {
    setOpen(false);
    try { localStorage.setItem(HIDE_KEY, String(Date.now() + HIDE_DAYS * 864e5)); } catch { /* */ }
  };

  return (
    <aside aria-label="Netra köməkçisi" data-cta="mascot"
      className="fixed left-3 bottom-20 md:left-6 md:bottom-6 z-40 w-[290px] max-w-[calc(100vw-1.5rem)] rounded-2xl bg-white shadow-2xl border border-gray-200 p-4">
      <button type="button" onClick={close} aria-label="Bağla" className="absolute top-2 right-2 p-1 text-gray-400 hover:text-gray-700">
        <X size={18} />
      </button>
      <div className="flex items-start gap-3">
        <div className="relative shrink-0">
          <img src="/netra-avatar.webp" alt="" width="52" height="52" className="rounded-full ring-4 ring-primary/15 bg-white object-cover" style={{ width: 52, height: 52 }} />
          <span className="absolute -bottom-1 -right-1 flex items-end gap-[2px] h-4 rounded-full bg-primary px-1.5 py-[3px]" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <span key={i} className={`w-[3px] rounded-full bg-white ${talking ? 'animate-pulse' : ''}`} style={{ height: talking ? 4 + i * 3 : 4, animationDelay: `${i * 120}ms` }} />
            ))}
          </span>
        </div>
        <div className="pr-4">
          <p className="text-sm font-semibold text-gray-900 leading-snug">Salam! Biznesiniz üçün hazır SMM paketlərimiz var.</p>
          <Link to="/paketler" onClick={close} className="mt-1 inline-block text-sm text-primary font-semibold underline underline-offset-2">Paketlərə bax</Link>
        </div>
      </div>
      <GreetingAudio label="Səsli mesajı dinləyin" onPlay={() => setTalking(true)} onStop={() => setTalking(false)}
        className="mt-3 w-full justify-center px-4 py-2.5 text-sm text-white bg-primary hover:bg-secondary" />
    </aside>
  );
};

export default TalkingMascot;
