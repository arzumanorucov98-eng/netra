// WhatsApp linkləri: hazır mesajla açılır ki, müştərinin hansı xidmət/paket barədə yazdığı dərhal görünsün
export const WA_BASE = 'https://wa.me/994519784946';

export const waLink = (text, base = WA_BASE) => {
  const clean = (base || WA_BASE).split('?')[0];
  return text ? `${clean}?text=${encodeURIComponent(text)}` : clean;
};
