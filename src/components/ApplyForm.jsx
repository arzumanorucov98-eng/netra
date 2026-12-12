import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle, MessageCircle } from 'lucide-react';
import { createOrder } from '../firebase/api';
import { trackLead } from '../utils/track';
import { waLink } from '../utils/wa';

// Müraciət forması (vakansiya, model): sahələr props ilə gəlir. Göndər → WhatsApp hazır mesaj
// + ehtiyat üçün admin "Sifarişlər" (type: 'callback', Firestore qaydaları bunu qəbul edir).
const ApplyForm = ({ kind, intro, fields, location, consent, after }) => {
  const { pathname } = useLocation();
  const [v, setV] = useState({});
  const [ok, setOk] = useState(!consent);
  const [error, setError] = useState('');
  const [state, setState] = useState('idle');
  const val = (id) => (v[id] || '').trim();

  const lines = () => fields.filter((f) => val(f.id)).map((f) => `${f.label}: ${val(f.id)}`);
  const message = () => [intro, ...lines(), `Səhifə: netramarketing.az${pathname}`].join('\n');

  const submit = async (e) => {
    e.preventDefault();
    const missing = fields.find((f) => f.required && !val(f.id));
    if (missing) return setError(`${missing.label} yazın`);
    const phone = fields.find((f) => f.type === 'tel');
    if (phone && val(phone.id).replace(/\D/g, '').length < 9) return setError('Nömrəni tam yazın');
    const low = fields.find((f) => f.min && Number(val(f.id)) < f.min);
    if (low) return setError(low.minError || `${low.label} ən azı ${low.min} olmalıdır`);
    if (!ok) return setError(consent);
    setError('');
    window.open(waLink(message()), '_blank', 'noopener');
    trackLead(`${kind}_form`, location);
    setState('sending');
    try {
      await createOrder({
        type: 'callback',
        customerName: val('name').slice(0, 100) || kind,
        customerPhone: (phone ? val(phone.id) : '-').slice(0, 30),
        totalPrice: 0,
        source: pathname,
        items: [{ name: `${kind}: ${lines().join(' | ')}`.slice(0, 900) }],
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
          <p>Təşəkkürlər! WhatsApp-da hazır mesajı göndərin. {after}</p>
          <a data-no-track className="inline-block mt-2 underline font-semibold text-primary" target="_blank" rel="noopener noreferrer" href={waLink(message())}>WhatsApp açılmadısa, buraya basın</a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate data-cta={location} className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 md:p-8">
      <div className="grid sm:grid-cols-2 gap-3">
        {fields.map((f) => (
          <div key={f.id} className={f.wide ? 'sm:col-span-2' : ''}>
            <label htmlFor={`af-${kind}-${f.id}`} className="block text-sm font-medium text-gray-700 mb-1">{f.label}{f.required ? '' : ' (istəyə bağlı)'}</label>
            {f.options ? (
              <select id={`af-${kind}-${f.id}`} className={input} value={v[f.id] || ''} onChange={(e) => setV((p) => ({ ...p, [f.id]: e.target.value }))}>
                <option value="">Seçin</option>
                {f.options.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : f.wide ? (
              <textarea id={`af-${kind}-${f.id}`} rows={3} className={input} placeholder={f.placeholder} maxLength={500} value={v[f.id] || ''} onChange={(e) => setV((p) => ({ ...p, [f.id]: e.target.value }))} />
            ) : (
              <input id={`af-${kind}-${f.id}`} className={input} type={f.type || 'text'} inputMode={f.type === 'tel' ? 'tel' : undefined} placeholder={f.placeholder} maxLength={150}
                value={v[f.id] || ''} onChange={(e) => setV((p) => ({ ...p, [f.id]: e.target.value }))} />
            )}
          </div>
        ))}
      </div>
      {consent && (
        <label className="mt-4 flex items-start gap-2 text-sm text-gray-700 cursor-pointer">
          <input type="checkbox" className="mt-0.5 w-4 h-4 accent-blue-700" checked={ok} onChange={(e) => setOk(e.target.checked)} />
          <span>{consent}</span>
        </label>
      )}
      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
      <button type="submit" disabled={state === 'sending'} className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg px-8 py-3.5 font-semibold text-white bg-green-600 hover:bg-green-700 disabled:opacity-60 transition-colors">
        <MessageCircle size={18} aria-hidden="true" /> {state === 'sending' ? 'Göndərilir…' : 'WhatsApp ilə göndər'}
      </button>
      <p className="mt-3 text-xs text-gray-500">Məlumatlarınızı yalnız bu müraciət üçün istifadə edirik: <Link to="/mexfilik-siyaseti" className="underline">məxfilik siyasəti</Link>.</p>
    </form>
  );
};

export default ApplyForm;
