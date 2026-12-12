import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Phone, CheckCircle } from 'lucide-react';
import { createOrder } from '../firebase/api';
import { trackLead } from '../utils/track';
import { waLink } from '../utils/wa';

// "Sizə zəng edək": ad + telefon. Göndər basılanda müştəridə WhatsApp hazır mesajla
// (ad, nömrə, mövzu, səhifə) açılır ki, müraciət birbaşa bizim WhatsApp-a gəlsin.
// Ehtiyat üçün müraciət admin paneldə "Sifarişlər" bölməsinə də yazılır (type: 'callback').
const CallbackForm = ({ topic = 'Pulsuz konsultasiya', location = 'form', dark = false }) => {
  const { pathname } = useLocation();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [state, setState] = useState('idle'); // idle | sending | done | error
  const [error, setError] = useState('');

  const waMessage = () => [
    'Salam, mənə zəng edin.',
    `Adım: ${name.trim()}`,
    `Nömrəm: ${phone.trim()}`,
    `Mövzu: ${topic}`,
    `Səhifə: netramarketing.az${pathname}`,
  ].join('\n');

  const submit = async (e) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (name.trim().length < 2) return setError('Adınızı yazın');
    if (digits.length < 9) return setError('Telefon nömrəsini tam yazın');
    setError('');
    // WhatsApp dərhal (klik anında) açılmalıdır, yoxsa telefon brauzerləri pəncərəni bloklayır
    window.open(waLink(waMessage()), '_blank', 'noopener');
    trackLead('callback_form', location, { topic });
    setState('sending');
    try {
      await createOrder({
        type: 'callback',
        customerName: name.trim(),
        customerPhone: phone.trim(),
        totalPrice: 0,
        source: pathname,
        items: [{ name: `Zəng sifarişi: ${topic} (${pathname})` }],
      });
    } catch (err) {
      // Admin panelə yazılmasa da, müraciət WhatsApp mesajı ilə gəlir
      console.error('Zəng sifarişi admin panelə yazılmadı:', err);
    }
    setState('done');
  };

  const text = dark ? 'text-white' : 'text-gray-800';
  const muted = dark ? 'text-slate-300' : 'text-gray-500';
  const input = 'w-full rounded-md px-4 py-3 text-gray-900 bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400';

  if (state === 'done') {
    return (
      <div className={`flex items-start gap-3 ${text}`} role="status">
        <CheckCircle className="text-green-500 shrink-0" size={24} aria-hidden="true" />
        <div>
          <p>Təşəkkürlər, {name.trim()}! WhatsApp-da hazır mesajı göndərin, tezliklə sizə zəng edəcəyik.</p>
          <a data-no-track className="inline-block mt-2 underline font-semibold" target="_blank" rel="noopener noreferrer"
            href={waLink(waMessage())}>WhatsApp açılmadısa, buraya basın</a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="w-full" data-cta={location} noValidate>
      <p className={`font-semibold mb-3 flex items-center gap-2 ${text}`}>
        <Phone size={18} aria-hidden="true" /> Yazmaq istəmirsiniz? Sizə zəng edək
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <label className="sr-only" htmlFor={`cb-name-${location}`}>Adınız</label>
        <input id={`cb-name-${location}`} className={input} placeholder="Adınız" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
        <label className="sr-only" htmlFor={`cb-phone-${location}`}>Telefon nömrəniz</label>
        <input id={`cb-phone-${location}`} className={input} placeholder="Telefon: 050 000 00 00" type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" />
        <button type="submit" disabled={state === 'sending'} className="shrink-0 rounded-md px-6 py-3 font-semibold text-white bg-green-600 hover:bg-green-700 disabled:opacity-60 transition-colors">
          {state === 'sending' ? 'Göndərilir…' : 'Göndər'}
        </button>
      </div>
      {error && <p className={`mt-2 text-sm ${dark ? 'text-red-300' : 'text-red-600'}`}>{error}</p>}
      <p className={`mt-2 text-xs ${muted}`}>Göndər basanda WhatsApp hazır mesajla açılacaq. Nömrənizi yalnız sizinlə əlaqə üçün istifadə edirik.</p>
    </form>
  );
};

export default CallbackForm;
