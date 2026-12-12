import React from 'react'
import { createRoot } from 'react-dom/client'
import { MotionGlobalConfig } from 'framer-motion'
import App from './App.jsx'
import './index.css'
import { installLeadTracking } from './utils/track'

installLeadTracking()

// Səhifələr Puppeteer ilə prerender olunur: HTML React-in server render-i deyil, brauzerdə
// çəkilmiş DOM-dur (məs. "{price} AZN" kimi yanaşı mətnlər bir mətnə birləşir). Ona görə
// hydrateRoot hər səhifədə uyğunsuzluq tapıb (#418/#423/#425) bütün səhifəni yenidən çəkirdi.
// createRoot eyni nəticəni xətasız verir. Prerender HTML-i axtarış sistemləri və ilk görüntü üçün qalır,
// ilk render isə səhifəyə yazılmış Firestore məlumatı ilə olur (src/firebase/snapshot.js),
// buna görə məzmun dəyişib yerindən oynamır.
//
// Prerender HTML-də animasiyalı bloklar artıq görünən yazılıb (vite.config.js → revealMotion).
// İlk açılışda ekrandakı blokları yenidən gizlədib "fade-in" etmək həm sıçrayış yaradır, həm
// LCP-ni gecikdirir. Ona görə ilk açılışda animasiyalar dərhal son vəziyyətinə keçir;
// istifadəçi sürüşdürməyə başlayanda (və ya 2 saniyədən sonra) aşağıdakı bloklar adi qaydada animasiya olur.
const rootEl = document.getElementById('root')
if (rootEl.hasChildNodes() && window.__PRERENDER_INJECTED === undefined) {
  MotionGlobalConfig.skipAnimations = true
  const release = () => {
    MotionGlobalConfig.skipAnimations = false
    window.removeEventListener('scroll', release)
    window.removeEventListener('wheel', release)
    window.removeEventListener('touchmove', release)
  }
  window.addEventListener('scroll', release, { passive: true })
  window.addEventListener('wheel', release, { passive: true })
  window.addEventListener('touchmove', release, { passive: true })
  setTimeout(release, 2000)
}

createRoot(rootEl).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
