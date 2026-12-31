// Saytda eyni anda yalnız bir səs oxusun: yeni səs başlayanda əvvəlki dayanır.
let current = null;

export const playExclusive = (audio) => {
  if (current && current !== audio) {
    try { current.pause(); } catch { /* yoxdur */ }
  }
  current = audio;
  return audio.play();
};

export const releaseAudio = (audio) => {
  if (current === audio) current = null;
};
