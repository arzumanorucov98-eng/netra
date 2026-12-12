import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Səhifələr Puppeteer ilə prerender olunur: HTML React-in server render-i deyil, brauzerdə
// çəkilmiş DOM-dur (məs. "{price} AZN" kimi yanaşı mətnlər bir mətnə birləşir). Ona görə
// hydrateRoot hər səhifədə uyğunsuzluq tapıb (#418/#423/#425) bütün səhifəni yenidən çəkirdi.
// createRoot eyni nəticəni xətasız verir. Prerender HTML-i axtarış sistemləri və ilk görüntü üçün qalır,
// ilk render isə səhifəyə yazılmış Firestore məlumatı ilə olur (src/firebase/snapshot.js),
// buna görə məzmun dəyişib yerindən oynamır.
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
