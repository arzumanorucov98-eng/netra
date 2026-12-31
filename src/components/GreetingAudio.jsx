import { useEffect, useRef, useState } from 'react';
import { Volume2, Square } from 'lucide-react';
import { greetingAudio } from '../data/siteExtras';
import { playExclusive } from '../utils/audioBus';

// Səs faylı serverdə varsa true olur (fayl hələ yüklənməyibsə, düymə görünmür)
export const useGreetingAvailable = () => {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    if (typeof window === 'undefined' || window.__PRERENDER_INJECTED !== undefined) return;
    let alive = true;
    fetch(greetingAudio.src, { method: 'HEAD' })
      .then((r) => alive && setOk(r.ok && (r.headers.get('content-type') || '').startsWith('audio')))
      .catch(() => {});
    return () => { alive = false; };
  }, []);
  return ok;
};

// "Səsli salamı dinlə" düyməsi: basanda oxuyur, yenidən basanda dayanır
const GreetingAudio = ({ label = 'Səsli salamı dinlə', className = '', onPlay, onStop }) => {
  const available = useGreetingAvailable();
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => () => audioRef.current?.pause(), []);

  if (!available) return null;

  const toggle = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio(greetingAudio.src);
      audioRef.current.onended = () => { setPlaying(false); onStop?.(); };
      audioRef.current.onpause = () => setPlaying(false);
    }
    const a = audioRef.current;
    if (playing) {
      a.pause();
      a.currentTime = 0;
      setPlaying(false);
      onStop?.();
    } else {
      playExclusive(a).then(() => { setPlaying(true); onPlay?.(); }).catch(() => setPlaying(false));
    }
  };

  return (
    <button type="button" onClick={toggle} aria-pressed={playing} title={greetingAudio.text}
      className={`inline-flex items-center gap-2 rounded-full font-semibold transition-colors ${className}`}>
      {playing ? <Square size={16} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
      {playing ? 'Saxla' : label}
    </button>
  );
};

export default GreetingAudio;
