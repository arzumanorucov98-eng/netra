import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle, MessageCircle } from 'lucide-react';
import { createOrder } from '../firebase/api';
import { trackLead } from '../utils/track';
import { waLink } from '../utils/wa';
import { problemChips } from '../data/siteExtras';

// "Probleminizi yazın": hazır seçim + qısa forma. Göndər basılanda WhatsApp hazır mesajla açılır,
// ehtiyat üçün admin paneldə "Sifarişlər"ə də yazılır (type: 'callback', Firestore qaydaları bunu qəbul edir).
const ProblemForm = ({ location = 'problem_form' }) => {
  const { pathname } = useLocation();
  const [chip, setChip] = useState('');
  const [f, setF] = useState({ name: '', phone: '', field: '', link: '', text: '' });
  const [error, setError] = useState('');
  const [state, setState] = useState('idle');
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));

  const message = () => [
    'Salam, saytınızdan problemimi yazıram.',
    chip && `Problem: ${chip}`,
    f.text.trim() && `Ətraflı: ${f.text.trim()}`,
    `Adım: ${f.name.trim()}`,
    `Nömrəm: ${f.phone.trim()}`,
    f.field.trim() && `Sahəm: ${f.field.trim()}`,
    f.link.trim() && `Səhifəm: ${f.link.trim()}`,
    `Səhifə: netramarketing.az${pathname}`,
  ].filter(Boolean).join('\n');

  const submit = async (e) => {
    e.preventDefault();
    if (!chip && f.text.trim().length < 3) return setError('Problemi seçin və ya qısaca yazın');
    if (f.name.trim().length < 2) return setError('Adınızı yazın');
    if (f.phone.replace(/\D/g, '').length < 9) return setError('WhatsApp nömrənizi tam yazın');
    setError('');
    window.open(waLink(message()), '_blank', 'noopener');
    trackLead('problem_form', location, { topic: chip || 'Başqa' });
    setState('sending');
    try {
      await createOrder({
        type: 'callback',
        customerName: f.name.trim().slice(0, 100),
        customerPhone: f.phone.trim().slice(0, 30),
        totalPrice: 0,
        source: pathname,
        items: [{ name: `Problem: ${[chip, f.text.trim(), f.field.trim() && `Sahə: ${f.field.trim()}`, f.link.trim() && `Səhifə: ${f.link.trim()}`].filter(Boolean).join(' | ').slice(0, 900)}` }],
      });
    } catch (err) {
      console.error('Müraciət admin panelə yazılmadı:', err);
    }
    setState('done');
  };

  const input = 'w-full rounded-lg px-4 py-3 text-gray-900 bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400';

  if (state === 'done') {
    return (
      <div className="flex items-start gap-3 bg-white rounded-2xl border border-gray-200 p-6" role="status">
        <CheckCircle className="text-green-500 shrink-0" size={26} aria-hidden="true" />
        <div className="text-gray-800">
          <p>Təşəkkürlər, {f.name.trim()}! WhatsApp-da hazır mesajı göndərin, iş saatlarında sizə yazacağıq.</p>
          <a data-no-track className="inline-block mt-2 underline font-semibold text-primary" target="_blank" rel="noopener noreferrer" href={waLink(message())}>WhatsApp açılmadısa, buraya basın</a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate data-cta={location} className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 md:p-8 text-left">
      <p className="font-semibold text-gray-900 mb-3">Sizi nə narahat edir?</p>
      <div className="flex flex-wrap gap-2 mb-5" role="group" aria-label="Hazır problem variantları">
        {problemChips.map((c) => (
          <button key={c} type="button" onClick={() => setChip(chip === c ? '' : c)} aria-pressed={chip === c}
            className={`px-4 py-2 rounded-full text-sm border transition-colors ${chip === c ? 'bg-primary text-white border-primary' : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-primary'}`}>
            {c}
          </button>
        ))}
      </div>
      <label htmlFor={`pf-text-${location}`} className="sr-only">Probleminizi qısaca yazın</label>
      <textarea id={`pf-text-${location}`} rows={3} className={input} placeholder="Probleminizi öz sözlərinizlə qısaca yazın (istəyə bağlı)" value={f.text} onChange={set('text')} maxLength={600} />
      <div className="grid sm:grid-cols-2 gap-3 mt-3">
        <div><label htmlFor={`pf-name-${location}`} className="sr-only">Adınız</label>
          <input id={`pf-name-${location}`} className={input} placeholder="Adınız" value={f.name} onChange={set('name')} autoComplete="name" maxLength={100} /></div>
        <div><label htmlFor={`pf-phone-${location}`} className="sr-only">WhatsApp nömrəniz</label>
          <input id={`pf-phone-${location}`} className={input} placeholder="WhatsApp: 050 000 00 00" type="tel" inputMode="tel" value={f.phone} onChange={set('phone')} autoComplete="tel" maxLength={30} /></div>
        <div><label htmlFor={`pf-field-${location}`} className="sr-only">Biznesinizin sahəsi</label>
          <input id={`pf-field-${location}`} className={input} placeholder="Sahəniz (məs. mebel, klinika)" value={f.field} onChange={set('field')} maxLength={100} /></div>
        <div><label htmlFor={`pf-link-${location}`} className="sr-only">Instagram və ya TikTok linkiniz</label>
          <input id={`pf-link-${location}`} className={input} placeholder="Instagram / TikTok linki (istəyə bağlı)" value={f.link} onChange={set('link')} maxLength={200} /></div>
      </div>
      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
      <button type="submit" disabled={state === 'sending'} className="mt-5 w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg px-8 py-3.5 font-semibold text-white bg-green-600 hover:bg-green-700 disabled:opacity-60 transition-colors">
        <MessageCircle size={18} aria-hidden="true" /> {state === 'sending' ? 'Göndərilir…' : 'WhatsApp ilə göndər'}
      </button>
      <p className="mt-3 text-xs text-gray-500">
        Göndər basanda WhatsApp hazır mesajla açılır. Məlumatlarınızı yalnız sizinlə əlaqə üçün istifadə edirik: <Link to="/mexfilik-siyaseti" className="underline">məxfilik siyasəti</Link>.
      </p>
    </form>
  );
};

export default ProblemForm;
