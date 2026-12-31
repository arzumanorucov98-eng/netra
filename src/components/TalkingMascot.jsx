import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X, Volume2, Square } from 'lucide-react';
import { useGreetingAvailable } from './GreetingAudio';
import { greetingAudio } from '../data/siteExtras';
import { playExclusive } from '../utils/audioBus';

const HIDE_KEY = 'netra_mascot_hidden_until';
const HIDE_DAYS = 7;
const PLAYED_KEY = 'netra_mascot_played';
// Brauzerlər səsə yalnız bu hadisələrdən sonra icazə verir. pointerdown burada yoxdur:
// iPhone Safari onda icazə vermir, uğursuz cəhd isə növbəti (touchend) cəhdini bloklayırdı.
const GESTURES = ['touchend', 'click', 'mousedown', 'keydown'];

const readStore = (store, key) => { try { return store.getItem(key); } catch { return null; } };
const writeStore = (store, key, val) => { try { store.setItem(key, val); } catch { /* bağlıdır */ } };

// Danışan köməkçi (17 dekabr 2026-dan): səs ziyarətçinin səhifəyə ilk toxunuşunda (və ya ilk klik/düymə basışında)
// bir dəfə oxuyur, hər ziyarətdə bir dəfə. "Səsi saxla" ilə dayandırılır.
// Mobildə ekranı tutmasın deyə sol aşağıda kiçik dairəvi düymədir; kompüterdə kart kimi görünür.
// Bağlansa, köməkçi 7 gün görünmür və səs çalmır.
const TalkingMascot = () => {
  const { pathname } = useLocation();
  const audioReady = useGreetingAvailable();
  const [open, setOpen] = useState(false);
  const [talking, setTalking] = useState(false);
  const audioRef = useRef(null);

  const getAudio = () => {
    if (!audioRef.current) {
      const a = new Audio(greetingAudio.src);
      a.onplay = () => setTalking(true);
      a.onpause = () => setTalking(false);
      a.onended = () => setTalking(false);
      audioRef.current = a;
    }
    return audioRef.current;
  };

  const stop = () => {
    const a = audioRef.current;
    if (a) { a.pause(); a.currentTime = 0; }
    setTalking(false);
  };

  const play = () => {
    const a = getAudio();
    a.currentTime = 0;
    return playExclusive(a);
  };

  useEffect(() => {
    if (typeof window === 'undefined' || window.__PRERENDER_INJECTED !== undefined) return;
    if (Number(readStore(localStorage, HIDE_KEY) || 0) > Date.now()) return;
    const t = setTimeout(() => setOpen(true), 1200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => () => { audioRef.current?.pause(); }, []);

  const hiddenHere = pathname.startsWith('/admin');
  const visible = open && audioReady && !hiddenHere;

  // İlk toxunuşda bir dəfə səslənsin (hər ziyarətdə bir dəfə).
  // /paketler-də yox: orada hər paketin öz səsli izahı var, salam onların üstünə düşməsin.
  const quietHere = pathname === '/paketler';
  useEffect(() => {
    if (!visible || quietHere || readStore(sessionStorage, PLAYED_KEY)) return undefined;
    let done = false;
    const remove = () => GESTURES.forEach((ev) => document.removeEventListener(ev, onGesture, true));
    function onGesture(e) {
      if (done) return;
      // Köməkçinin öz düymələri səsi özü idarə edir
      if (e.target instanceof Element && e.target.closest('[data-cta="mascot"], [data-audio]')) {
        done = true; writeStore(sessionStorage, PLAYED_KEY, '1'); remove();
        return;
      }
      // Brauzer bu hadisəni toxunuş saymırsa (məs. sürüşdürmə), cəhd etmə və növbətini gözlə
      const ua = typeof navigator !== 'undefined' ? navigator.userActivation : undefined;
      if (ua && !ua.isActive) return;
      const a = getAudio();
      if (!a.paused) return;
      a.currentTime = 0;
      playExclusive(a).then(() => {
        done = true;
        writeStore(sessionStorage, PLAYED_KEY, '1');
        remove();
      }).catch(() => { /* brauzer hələ icazə vermir, növbəti toxunuşda yenə cəhd */ });
    }
    GESTURES.forEach((ev) => document.addEventListener(ev, onGesture, { capture: true, passive: true }));
    return remove;
  }, [visible, quietHere]);

  if (!visible) return null;

  const close = () => {
    stop();
    setOpen(false);
    writeStore(localStorage, HIDE_KEY, String(Date.now() + HIDE_DAYS * 864e5));
  };

  const toggle = () => (talking ? stop() : play().catch(() => {}));

  const bars = (
    <span className="absolute -bottom-1 -right-1 flex items-end gap-[2px] h-4 rounded-full bg-primary px-1.5 py-[3px]" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <span key={i} className={`w-[3px] rounded-full bg-white ${talking ? 'animate-pulse' : ''}`} style={{ height: talking ? 4 + i * 3 : 4, animationDelay: `${i * 120}ms` }} />
      ))}
    </span>
  );

  return (
    <>
      {/* Mobil: kiçik düymə, məzmunu örtmür */}
      <div data-cta="mascot" className="md:hidden fixed left-3 bottom-20 z-40">
        <button type="button" onClick={toggle} aria-pressed={talking}
          aria-label={talking ? 'Səsi saxla' : 'Səsli mesajı dinləyin'} title={greetingAudio.text}
          className="relative block rounded-full bg-white shadow-xl border border-gray-200 p-1">
          <img src="/netra-avatar.webp" alt="" width="48" height="48" className="rounded-full object-cover" style={{ width: 48, height: 48 }} />
          <span className="absolute -top-1 -right-1 flex items-center justify-center w-5 h-5 rounded-full bg-primary text-white" aria-hidden="true">
            {talking ? <Square size={10} /> : <Volume2 size={12} />}
          </span>
        </button>
        <button type="button" onClick={close} aria-label="Köməkçini bağla"
          className="absolute -bottom-2 -right-2 w-6 h-6 flex items-center justify-center rounded-full bg-gray-700 text-white shadow">
          <X size={14} />
        </button>
      </div>

      {/* Kompüter: kart */}
      <aside aria-label="Netra köməkçisi" data-cta="mascot"
        className="hidden md:block fixed left-6 bottom-6 z-40 w-[290px] rounded-2xl bg-white shadow-2xl border border-gray-200 p-4">
        <button type="button" onClick={close} aria-label="Bağla" className="absolute top-2 right-2 p-1 text-gray-500 hover:text-gray-800">
          <X size={18} />
        </button>
        <div className="flex items-start gap-3">
          <div className="relative shrink-0">
            <img src="/netra-avatar.webp" alt="" width="52" height="52" className="rounded-full ring-4 ring-primary/15 bg-white object-cover" style={{ width: 52, height: 52 }} />
            {bars}
          </div>
          <div className="pr-4">
            <p className="text-sm font-semibold text-gray-900 leading-snug">Salam! Biznesiniz üçün hazır SMM paketlərimiz var.</p>
            <Link to="/paketler" onClick={close} className="mt-1 inline-block text-sm text-primary font-semibold underline underline-offset-2">Paketlərə bax</Link>
          </div>
        </div>
        <button type="button" onClick={toggle} aria-pressed={talking} title={greetingAudio.text}
          className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-white bg-primary hover:bg-secondary transition-colors">
          {talking ? <Square size={16} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
          {talking ? 'Səsi saxla' : 'Səsli mesajı dinləyin'}
        </button>
      </aside>
    </>
  );
};

export default TalkingMascot;
