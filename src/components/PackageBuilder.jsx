import { useMemo, useState } from 'react';
import { Minus, Plus, MessageCircle } from 'lucide-react';
import { builderItems } from '../data/siteExtras';
import { waLink } from '../utils/wa';
import { trackLead } from '../utils/track';

// "Öz paketini yarat": xidmətləri seçib cəmi görmək və WhatsApp-a göndərmək
const PackageBuilder = ({ standalone = false }) => {
  const [qty, setQty] = useState({});
  const change = (id, d, max) => setQty((q) => ({ ...q, [id]: Math.max(0, Math.min(max, (q[id] || 0) + d)) }));
  const stepOf = (i) => i.step || 1;

  const chosen = useMemo(() => builderItems.filter((i) => qty[i.id] > 0).map((i) => ({ ...i, n: qty[i.id], sum: i.price * (qty[i.id] / stepOf(i)) })), [qty]);
  const total = chosen.reduce((s, i) => s + i.sum, 0);
  const monthly = chosen.filter((i) => i.monthly).reduce((s, i) => s + i.sum, 0);

  const message = () => [
    'Salam, saytda öz paketimi yığdım:',
    ...chosen.map((i) => `- ${i.name}${i.max > 1 ? ` x${i.n} ${i.unit}` : ''}: ${i.sum} AZN`),
    `Cəmi: ${total} AZN`,
    'Bu barədə danışmaq istəyirəm.',
  ].join('\n');

  return (
    <section id="oz-paketini-yarat" aria-label="Öz paketini yarat" className={`max-w-5xl mx-auto scroll-mt-24 ${standalone ? '' : 'mt-20'}`}>
      {!standalone && <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">Öz paketini yarat</h2>}
      <p className="text-gray-600 mb-6">Hazır paket istəmirsinizsə, lazım olan xidmətləri seçin və cəmi dərhal görün.</p>
      <div className="grid lg:grid-cols-[1fr_320px] gap-6 items-start">
        <ul className="bg-white rounded-2xl border border-gray-200 shadow-sm divide-y divide-gray-100">
          {builderItems.map((i) => {
            const n = qty[i.id] || 0;
            return (
              <li key={i.id} className="flex items-center justify-between gap-4 p-4">
                <div>
                  <p className="font-semibold text-gray-900">{i.name}</p>
                  <p className="text-sm text-gray-500">{i.price} AZN / {stepOf(i) > 1 ? `${stepOf(i)} ${i.unit}` : i.unit}</p>
                </div>
                {i.max === 1 ? (
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="w-5 h-5 accent-blue-700" checked={n === 1} onChange={() => change(i.id, n ? -1 : 1, 1)} />
                    <span className="sr-only">{i.name} seç</span>
                  </label>
                ) : (
                  <div className="flex items-center gap-2 shrink-0">
                    <button type="button" onClick={() => change(i.id, -stepOf(i), i.max)} aria-label={`${i.name}: azalt`} className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center hover:border-primary disabled:opacity-40" disabled={!n}><Minus size={16} /></button>
                    <span className={`${stepOf(i) > 1 ? 'w-14' : 'w-8'} text-center font-semibold`} aria-live="polite">{n}{stepOf(i) > 1 && n ? ` ${i.unit}` : ''}</span>
                    <button type="button" onClick={() => change(i.id, stepOf(i), i.max)} aria-label={`${i.name}: artır`} className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center hover:border-primary"><Plus size={16} /></button>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        <div className="bg-primary text-white rounded-2xl p-6 lg:sticky lg:top-24" data-cta="package_builder">
          <p className="text-slate-200">Seçdiyiniz xidmətlər</p>
          <p className="text-4xl font-extrabold mt-1" aria-live="polite">{total} AZN</p>
          {monthly > 0 && <p className="text-sm text-slate-200 mt-1">Bunun {monthly} AZN-i reklam idarəsidir və aylıq ödənilir.</p>}
          {chosen.length === 0 && <p className="text-sm text-slate-200 mt-3">Soldan xidmət seçin.</p>}
          {chosen.length > 0 && (
            <a href={waLink(message())} target="_blank" rel="noopener noreferrer" data-no-track
              onClick={() => trackLead('whatsapp', 'package_builder', { value: total })}
              className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3.5 font-semibold text-white bg-green-700 hover:bg-green-800 transition-colors">
              <MessageCircle size={18} aria-hidden="true" /> WhatsApp-a göndər
            </a>
          )}
          <p className="text-xs text-slate-300 mt-4">Qiymətlər xidmət səhifələrindəki qiymətlərdir. Reklam büdcəsi ayrıca ödənilir. Dəqiq təklifi danışdıqdan sonra veririk.</p>
        </div>
      </div>
    </section>
  );
};

export default PackageBuilder;
