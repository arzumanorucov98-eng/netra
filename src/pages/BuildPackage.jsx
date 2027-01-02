import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import PackageBuilder from '../components/PackageBuilder';

// /oz-paketini-yarat: hazır paket yerinə xidmətləri ayrı-ayrı seçmək (PackageBuilder /paketler-də də var)
const BuildPackage = () => (
  <div className="bg-light">
    <PageHero title="Öz paketini yarat"
      text="Lazım olan xidmətləri seçin, sayını artırın və qiyməti dərhal görün. Sonra seçiminizi bir toxunuşla WhatsApp-a göndərin." />
    <div className="container mx-auto px-4 py-14">
      <PackageBuilder standalone />
      <p className="max-w-5xl mx-auto mt-10 text-gray-600">
        Hazır paket daha sərfəli ola bilər: ayda 12 videodan başlayan <Link to="/paketler" className="text-primary font-semibold underline">SMM paketlərinə</Link> baxın. Hansının uyğun olduğunu bilmirsinizsə, WhatsApp-dan yazın, pulsuz tövsiyə verək.
      </p>
    </div>
  </div>
);

export default BuildPackage;
