import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import ApplyForm from '../components/ApplyForm';

const roles = ['SMM menecer', 'Videoqraf', 'Video montajçı', 'Qrafik dizayner', 'Target reklam mütəxəssisi', 'Kontent yaradıcısı', 'Digər'];

const Careers = () => (
  <div className="bg-light">
    <PageHero title="Vakansiyalar: Netra-da işləyin" text="Sosial media, video və reklamla işləməyi sevirsinizsə, müraciətinizi göndərin. Uyğun vəzifə olanda sizinlə əlaqə saxlayırıq." />
    <div className="container mx-auto px-4 max-w-4xl py-14">
      <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">Hansı sahələrdə işləyirik</h2>
      <ul className="flex flex-wrap gap-2 mb-10">
        {roles.filter((r) => r !== 'Digər').map((r) => <li key={r} className="px-4 py-2 rounded-full bg-white border border-gray-200 text-gray-700">{r}</li>)}
      </ul>
      <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">Müraciət edin</h2>
      <p className="text-gray-600 mb-6">Formanı doldurun. WhatsApp açılanda CV-nizi və ya portfolionuzu mesaja əlavə edin.</p>
      <ApplyForm kind="Vakansiya müraciəti" location="careers_form"
        intro="Salam, Netra-da işləmək üçün müraciət edirəm."
        after="CV-nizi və portfolionuzu da mesaja əlavə edin."
        fields={[
          { id: 'name', label: 'Ad, soyad', required: true },
          { id: 'phone', label: 'Telefon (WhatsApp)', type: 'tel', required: true, placeholder: '050 000 00 00' },
          { id: 'role', label: 'Sahə', options: roles, required: true },
          { id: 'portfolio', label: 'Portfolio və ya Instagram linki', placeholder: 'https://' },
          { id: 'about', label: 'Özünüz haqqında qısaca', wide: true, placeholder: 'Təcrübəniz, bacarıqlarınız' },
        ]} />
      <p className="mt-8 text-gray-600">Netra-nın nə iş gördüyünə <Link to="/real-is-numuneleri" className="text-primary underline font-semibold">real iş nümunələrində</Link> baxa bilərsiniz.</p>
    </div>
  </div>
);

export default Careers;
