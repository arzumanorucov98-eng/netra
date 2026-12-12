// Müraciət ölçmə: WhatsApp və zəng düymələrinə basılanda Google Analytics-ə
// "generate_lead" hadisəsi gedir (hansı səhifədən, hansı düymədən). Formalar trackLead-i özü çağırır.
// GA4-də "generate_lead"-i əsas hədəf (key event) kimi işarələmək lazımdır.

export const trackLead = (method, location, extra = {}) => {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  // Prerender zamanı hadisə göndərilməsin
  if (window.__PRERENDER_INJECTED !== undefined) return;
  window.gtag('event', 'generate_lead', {
    method,
    cta_location: location || 'unknown',
    page_path: window.location.pathname,
    transport_type: 'beacon',
    ...extra,
  });
};

const methodFor = (href) => {
  if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//i.test(href)) return 'whatsapp';
  if (/^tel:/i.test(href)) return 'phone';
  if (/^mailto:/i.test(href)) return 'email';
  return null;
};

// Düymənin yeri: data-cta atributu, yoxsa ən yaxın bölmənin adı
const locationFor = (el) => {
  const tagged = el.closest('[data-cta]');
  if (tagged) return tagged.getAttribute('data-cta');
  if (el.closest('header')) return 'header';
  if (el.closest('footer')) return 'footer';
  const section = el.closest('section[aria-label]');
  if (section) return section.getAttribute('aria-label');
  return 'content';
};

export const installLeadTracking = () => {
  if (typeof document === 'undefined') return;
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.hasAttribute('data-no-track')) return;
    const method = methodFor(a.getAttribute('href') || '');
    if (method) trackLead(method, locationFor(a));
  }, { capture: true });
};
