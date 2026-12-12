import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X, Volume2, Square } from 'lucide-react';
import { useGreetingAvailable } from './GreetingAudio';
import { greetingAudio } from '../data/siteExtras';

const HIDE_KEY = 'netra_mascot_hidden_until';
const PLAYED_KEY = 'netra_voice_played';
const HIDE_DAYS = 7;
const UNLOCK_EVENTS = ['pointerdown', 'keydown', 'touchstart'];

const readStore = (store, key) => { try { return store.getItem(key); } catch { return null; } };
const writeStore = (store, key, val) => { try { store.setItem(key, val); } catch { /* bağlıdır */ } };

// Danışan köməkçi: sayt açılan kimi sol aşağıda çıxır və səsli salamı özü oxuyur.
// Brauzer səsi bloklasa, ziyarətçinin ilk toxunuşunda başlayır. "Saxla" ilə dayandırılır.
// Səs hər brauzer sessiyasında bir dəfə özü oxuyur; bağlansa, köməkçi 7 gün görünmür.
const TalkingMascot = () => {
  const { pathname } = useLocation();
  const audioReady = useGreetingAvailable();
  const [open, setOpen] = useState(false);
  const [talking, setTalking] = useState(false);
  const audioRef = useRef(null);
  const unlockRef = useRef(null);

  const getAudio = () => {
    if (!audioRef.current) {
      const a = new Audio(greetingAudio.src);
      a.preload = 'auto';
      a.onplay = () => setTalking(true);
      a.onpause = () => setTalking(false);
      a.onended = () => setTalking(false);
      audioRef.current = a;
    }
    return audioRef.current;
  };

  const removeUnlock = () => {
    if (unlockRef.current) {
      UNLOCK_EVENTS.forEach((e) => window.removeEventListener(e, unlockRef.current, true));
      unlockRef.current = null;
    }
  };

  const stop = () => {
    removeUnlock();
    const a = audioRef.current;
    if (a) { a.pause(); a.currentTime = 0; }
    setTalking(false);
  };

  const play = () => {
    removeUnlock();
    const a = getAudio();
    a.currentTime = 0;
    return a.play();
  };

  useEffect(() => {
    if (typeof window === 'undefined' || window.__PRERENDER_INJECTED !== undefined) return;
    if (Number(readStore(localStorage, HIDE_KEY) || 0) > Date.now()) return;
    const t = setTimeout(() => setOpen(true), 1200);
    return () => clearTimeout(t);
  }, []);

  const hiddenHere = pathname.startsWith('/admin');
  const visible = open && audioReady && !hiddenHere;

  // Açılan kimi bir dəfə avtomatik oxu
  useEffect(() => {
    if (!visible || readStore(sessionStorage, PLAYED_KEY)) return;
    writeStore(sessionStorage, PLAYED_KEY, '1');
    play().catch(() => {
      // Brauzer icazə vermədi: ilk klik/toxunuş/düymədə başlat
      const unlock = (ev) => {
        if (ev.target?.closest?.('[data-mascot-control]')) { removeUnlock(); return; }
        play().catch(() => {});
      };
      unlockRef.current = unlock;
      UNLOCK_EVENTS.forEach((e) => window.addEventListener(e, unlock, true));
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  useEffect(() => () => { removeUnlock(); audioRef.current?.pause(); }, []);

  if (!visible) return null;

  const close = () => {
    stop();
    setOpen(false);
    writeStore(localStorage, HIDE_KEY, String(Date.now() + HIDE_DAYS * 864e5));
  };

  const toggle = () => (talking ? stop() : play().catch(() => {}));

  return (
    <aside aria-label="Netra köməkçisi" data-cta="mascot"
      className="fixed left-3 bottom-20 md:left-6 md:bottom-6 z-40 w-[290px] max-w-[calc(100vw-1.5rem)] rounded-2xl bg-white shadow-2xl border border-gray-200 p-4">
      <button type="button" onClick={close} aria-label="Bağla" data-mascot-control className="absolute top-2 right-2 p-1 text-gray-400 hover:text-gray-700">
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
          <Link to="/paketler" onClick={close} data-mascot-control className="mt-1 inline-block text-sm text-primary font-semibold underline underline-offset-2">Paketlərə bax</Link>
        </div>
      </div>
      <button type="button" onClick={toggle} aria-pressed={talking} data-mascot-control title={greetingAudio.text}
        className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-white bg-primary hover:bg-secondary transition-colors">
        {talking ? <Square size={16} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
        {talking ? 'Səsi saxla' : 'Səsli mesajı dinləyin'}
      </button>
    </aside>
  );
};

export default TalkingMascot;
