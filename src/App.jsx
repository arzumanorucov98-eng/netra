import { lazy, Suspense } from 'react';
import { Navigate, BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import SEOHead, { SiteSchema } from './components/SEOHead';

import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Packages from './pages/Packages';
import SmmService from './pages/SmmService';
import CaseStudies from './pages/CaseStudies';
import Founder from './pages/Founder';
import CaseStudy from './pages/CaseStudy';
import Catalog from './pages/Catalog';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import NotFound from './pages/NotFound';
import Contact from './pages/Contact';
import FaqPage from './pages/FaqPage';
import Privacy from './pages/Privacy';
import Careers from './pages/Careers';
import BuildPackage from './pages/BuildPackage';
import ModelApply from './pages/ModelApply';
import TalkingMascot from './components/TalkingMascot';
// Admin səhifələri ayrıca yüklənir ki, ziyarətçilər üçün sayt daha sürətli açılsın
const AdminLogin = lazy(() => import('./pages/AdminLogin'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));

import { CartProvider } from './context/CartContext';
import { DataProvider } from './context/DataContext';
import CartSidebar from './components/CartSidebar';

const Layout = ({ children }) => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  if (isAdmin) {
    return <main className="flex-grow">{children}</main>;
  }

  return (
    <div className="flex flex-col min-h-screen bg-light pb-14 md:pb-0">
      <Header />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
      <FloatingWhatsApp />
      <TalkingMascot />
      <CartSidebar />
    </div>
  );
};

function App() {
  return (
    <HelmetProvider>
      <DataProvider>
        <CartProvider>
          <Router>
            <SEOHead />
            <SiteSchema />
            <Layout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/haqqimizda" element={<About />} />
                <Route path="/about" element={<Navigate to="/haqqimizda" replace />} />
                <Route path="/arzuman-orucov" element={<Founder />} />
                <Route path="/xidmetlerimiz" element={<Services />} />
                <Route path="/xidmetlerimiz/:slug" element={<ServiceDetail />} />
                <Route path="/paketler" element={<Packages />} />
                <Route path="/smm-xidmeti" element={<SmmService />} />
                <Route path="/real-is-numuneleri" element={<CaseStudies />} />
                <Route path="/real-is-numuneleri/:slug" element={<CaseStudy />} />
                <Route path="/kataloq" element={<Catalog />} />
                <Route path="/elaqe" element={<Contact />} />
                <Route path="/faq" element={<FaqPage />} />
                <Route path="/mexfilik-siyaseti" element={<Privacy />} />
                <Route path="/vakansiyalar" element={<Careers />} />
                <Route path="/oz-paketini-yarat" element={<BuildPackage />} />
                <Route path="/model-ol" element={<ModelApply />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/category/:category" element={<Blog />} />
                <Route path="/blog/:slug" element={<BlogPost />} />
                <Route path="/admin" element={<Suspense fallback={null}><AdminLogin /></Suspense>} />
                <Route path="/admin/login" element={<Suspense fallback={null}><AdminLogin /></Suspense>} />
                <Route path="/admin/dashboard" element={<Suspense fallback={null}><AdminDashboard /></Suspense>} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Layout>
          </Router>
        </CartProvider>
      </DataProvider>
    </HelmetProvider>
  );
}

export default App;
