import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

// Olmayan ünvanlar üçün səhifə. Build zamanı dist/404.html kimi yazılır (vite.config.js),
// Firebase Hosting onu 404 status kodu ilə göstərir.
const NotFound = () => (
  <div className="py-24 bg-light min-h-[60vh]">
    <Helmet defer={false}>
      <title>Səhifə tapılmadı | Netra Marketing</title>
      <meta name="robots" content="noindex, follow" />
    </Helmet>
    <div className="container mx-auto px-4 text-center max-w-2xl">
      <p className="text-6xl font-bold text-primary mb-4">404</p>
      <h1 className="text-3xl font-bold text-primary mb-4">Səhifə tapılmadı</h1>
      <p className="text-gray-600 mb-8">
        Axtardığınız səhifə silinib, adı dəyişib və ya ünvan səhv yazılıb. Aşağıdakı səhifələrdən birinə keçə bilərsiniz.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link to="/" className="inline-block bg-primary text-white px-6 py-3 rounded-full font-bold hover:bg-secondary transition-colors">Ana səhifə</Link>
        <Link to="/smm-xidmeti" className="inline-block border border-primary text-primary px-6 py-3 rounded-full font-bold hover:bg-primary hover:text-white transition-colors">SMM xidməti</Link>
        <Link to="/xidmetlerimiz" className="inline-block border border-primary text-primary px-6 py-3 rounded-full font-bold hover:bg-primary hover:text-white transition-colors">Xidmətlərimiz</Link>
        <Link to="/blog" className="inline-block border border-primary text-primary px-6 py-3 rounded-full font-bold hover:bg-primary hover:text-white transition-colors">Bloq</Link>
      </div>
    </div>
  </div>
);

export default NotFound;
