import PageHero from '../components/PageHero';
import ApplyForm from '../components/ApplyForm';

const steps = [
  'Formanı doldurun və WhatsApp-da göndərin',
  'Mesaja 2-3 aydın şəklinizi əlavə edin',
  'Uyğun çəkiliş olanda sizinlə əlaqə saxlayırıq',
  'Çəkilişin günü, yeri və şərtləri əvvəlcədən razılaşdırılır',
];

const ModelApply = () => (
  <div className="bg-light">
    <PageHero title="Model ol: çəkilişlərimizdə iştirak edin" text="Müştərilərimiz üçün reklam videoları və reels çəkirik. Kamera qarşısında olmaq istəyirsinizsə, müraciət edin." />
    <div className="container mx-auto px-4 max-w-4xl py-14">
      <h2 className="text-2xl md:text-3xl font-bold text-primary mb-5">Necə işləyir</h2>
      <ol className="grid sm:grid-cols-2 gap-4 mb-10">
        {steps.map((s, i) => (
          <li key={s} className="flex items-start gap-3 bg-white rounded-xl border border-gray-200 p-4">
            <span className="w-8 h-8 shrink-0 rounded-full bg-primary text-white font-bold flex items-center justify-center" aria-hidden="true">{i + 1}</span>
            <span className="text-gray-700">{s}</span>
          </li>
        ))}
      </ol>
      <p className="mb-6 text-gray-700 bg-amber-50 border border-amber-200 rounded-xl p-4">Müraciət yalnız 18 yaşı tamam olanlar üçündür.</p>
      <ApplyForm kind="Model müraciəti" location="model_form"
        intro="Salam, Netra çəkilişlərində model kimi iştirak etmək istəyirəm."
        after="2-3 aydın şəklinizi də mesaja əlavə edin."
        consent="18 yaşım tamamdır və məlumatlarımın bu müraciət üçün istifadəsinə razıyam."
        fields={[
          { id: 'name', label: 'Ad, soyad', required: true },
          { id: 'phone', label: 'Telefon (WhatsApp)', type: 'tel', required: true, placeholder: '050 000 00 00' },
          { id: 'age', label: 'Yaş', type: 'number', required: true, min: 18, minError: 'Müraciət yalnız 18 yaşı tamam olanlar üçündür' },
          { id: 'city', label: 'Şəhər', required: true, placeholder: 'Bakı' },
          { id: 'instagram', label: 'Instagram linki', placeholder: 'https://instagram.com/...' },
          { id: 'height', label: 'Boy (sm)', type: 'number' },
          { id: 'about', label: 'Təcrübəniz (çəkiliş, reklam, teatr və s.)', wide: true },
        ]} />
    </div>
  </div>
);

export default ModelApply;
