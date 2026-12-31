import { useEffect, useRef, useState } from 'react';
import { Volume2, Pause } from 'lucide-react';
import { playExclusive, releaseAudio } from '../utils/audioBus';

// Paket haqqında qısa səsli izah: yalnız toxunanda oxuyur, özü başlamır.
// Fayl ilk toxunuşda yüklənir (preload yoxdur), eyni anda bir səs oxuyur.
// Fayl serverdə varsa düymə görünür (səs hələ yüklənməyibsə, düymə gizli qalır)
const useAudioAvailable = (src) => {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    if (!src || typeof window === 'undefined' || window.__PRERENDER_INJECTED !== undefined) return undefined;
    let alive = true;
    fetch(src, { method: 'HEAD' })
      .then((r) => alive && setOk(r.ok && (r.headers.get('content-type') || '').startsWith('audio')))
      .catch(() => {});
    return () => { alive = false; };
  }, [src]);
  return ok;
};

const PackageAudio = ({ src, text, name, className = '' }) => {
  const available = useAudioAvailable(src);
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => () => {
    const a = ref.current;
    if (a) { a.pause(); releaseAudio(a); }
  }, []);

  const getAudio = () => {
    if (!ref.current) {
      const a = new Audio(src);
      a.preload = 'auto';
      a.onplay = () => setPlaying(true);
      a.onpause = () => setPlaying(false);
      a.onended = () => { setPlaying(false); setProgress(0); releaseAudio(a); };
      a.ontimeupdate = () => a.duration && setProgress(a.currentTime / a.duration);
      ref.current = a;
    }
    return ref.current;
  };

  if (!available) return null;

  const toggle = (e) => {
    e.stopPropagation();
    const a = getAudio();
    if (!a.paused) { a.pause(); return; }
    if (a.ended) a.currentTime = 0;
    playExclusive(a).catch(() => setPlaying(false));
  };

  return (
    <button type="button" onClick={toggle} aria-pressed={playing} data-cta="package_audio" data-audio
      aria-label={playing ? `${name} paketi haqqında səsi dayandır` : `${name} paketi haqqında dinləyin`}
      title={text}
      className={`relative overflow-hidden inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors ${className}`}>
      <span className="absolute inset-y-0 left-0 bg-current opacity-15 transition-[width] duration-300" style={{ width: `${progress * 100}%` }} aria-hidden="true" />
      {playing ? <Pause size={16} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
      <span>{playing ? 'Dayandır' : 'Paket haqqında dinləyin'}</span>
    </button>
  );
};

export default PackageAudio;
