import { motion } from 'framer-motion';
import { X, CheckCircle2, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { waLink } from '../utils/wa';
import { PlanPicker, packageMessage } from './PackageCard';
import PackageAudio from './PackageAudio';
import { fmt, DEFAULT_MONTHS } from '../data/smmPackages';

const PackageModal = ({ pkg, months: initialMonths = DEFAULT_MONTHS, onClose }) => {
  const [months, setMonths] = useState(initialMonths);
  const plan = pkg.plans?.find((p) => p.months === months);
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      ></motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.8, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.8, y: 50 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto z-10"
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-500 transition-colors z-20"
        >
          <X size={24} />
        </button>

        <div className="p-8 md:p-10">
          <div className="text-center border-b pb-6 mb-6">
            <h2 className="text-3xl font-bold text-primary mb-2">{pkg.name}</h2>
            {!pkg.plans && <div className="text-2xl font-extrabold text-blue-600 mb-4">{pkg.price}</div>}
            <p className="text-gray-600">{pkg.description}</p>
            {pkg.audio && (
              <PackageAudio src={pkg.audio} text={pkg.audioText} name={pkg.name}
                className="mt-4 px-4 py-2 text-sm text-primary border border-primary/40 hover:border-primary" />
            )}
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-bold text-primary mb-4">Paketə daxildir:</h3>
            <ul className="space-y-4">
              {pkg.features.map((feature, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-start"
                >
                  <CheckCircle2 className="text-green-500 mr-3 flex-shrink-0 mt-0.5" size={20} />
                  <span className="text-gray-700">{feature}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {pkg.targetAudience && (
            <div className="bg-blue-50 p-4 rounded-xl mb-8 border border-blue-100 text-blue-800 text-sm">
              <strong>Kimin üçün:</strong> {pkg.targetAudience}
            </div>
          )}

          {pkg.plans && (
            <section aria-label={`${pkg.name}: qiymət`} className="mb-8">
              <h3 className="text-xl font-bold text-primary mb-5">Qiymət</h3>
              <PlanPicker pkg={pkg} months={months} setMonths={setMonths} />
              <div className="mt-5 overflow-x-auto rounded-xl border border-gray-200">
                <table className="w-full text-sm text-left">
                  <caption className="sr-only">{pkg.name} paketinin 1, 3 və 6 aylıq qiymətləri və qənaət</caption>
                  <thead className="bg-gray-50 text-gray-700"><tr><th scope="col" className="p-3">Müddət</th><th scope="col" className="p-3">Aylıq</th><th scope="col" className="p-3">Cəmi</th><th scope="col" className="p-3">Qənaət</th></tr></thead>
                  <tbody>
                    {pkg.plans.map((p) => (
                      <tr key={p.months} className={`border-t border-gray-100 ${p.recommended ? 'bg-green-50' : ''}`}>
                        <th scope="row" className="p-3 font-semibold text-gray-900">{p.months} ay{p.recommended ? <span className="block text-[11px] font-bold text-green-700">Tövsiyə olunur</span> : null}</th>
                        <td className="p-3">{fmt(p.perMonth)} AZN</td>
                        <td className="p-3">{fmt(p.total)} AZN</td>
                        <td className="p-3">{p.saving ? <span className="font-semibold text-green-700">{fmt(p.saving)} AZN (−{p.discount}%)</span> : '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs text-gray-500">Qənaət hər ay ayrıca ödəməklə müqayisədədir. Reklam büdcəsi ayrıca ödənilir.</p>
            </section>
          )}

          <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t">
            <a 
              href={waLink(packageMessage(pkg, plan))}
              data-cta="package_modal"
              target="_blank" 
              rel="noopener noreferrer"
              className="flex-1 bg-green-500 text-white py-4 rounded-xl font-bold flex items-center justify-center hover:bg-green-700 transition-colors"
            >
              <MessageCircle className="mr-2" size={20} />
              Sifariş Et / Məlumat Al
            </a>
            <button 
              onClick={onClose}
              className="px-8 py-4 rounded-xl font-bold bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
            >
              Bağla
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default PackageModal;
