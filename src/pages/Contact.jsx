import { Phone, MapPin, Clock, Mail, Instagram } from 'lucide-react';
import PageHero from '../components/PageHero';
import ProblemForm from '../components/ProblemForm';
import CallbackForm from '../components/CallbackForm';
import { MapEmbed } from '../components/HomeSections';
import { useData } from '../context/DataContext';
import { waLink } from '../utils/wa';
import { workingHours, contactEmail } from '../data/siteExtras';

const Contact = () => {
  const { companyInfo } = useData();
  const rows = [
    { icon: <Phone size={20} />, label: 'Telefon və WhatsApp', value: <a href={`tel:${companyInfo.phone}`} className="hover:underline">+994 51 978 49 46</a> },
    { icon: <MapPin size={20} />, label: 'Ünvan', value: <a href={companyInfo.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:underline"><address className="not-italic">{companyInfo.address}</address></a> },
    { icon: <Clock size={20} />, label: 'İş saatları', value: workingHours },
    { icon: <Mail size={20} />, label: 'E-poçt', value: <a href={`mailto:${contactEmail}`} className="hover:underline">{contactEmail}</a> },
    { icon: <Instagram size={20} />, label: 'Instagram', value: <a href={companyInfo.instagram} target="_blank" rel="noopener noreferrer" className="hover:underline">@netra.marketing</a> },
  ];
  return (
    <div className="bg-light">
      <PageHero title="Netra Marketing ilə əlaqə" text="Ən tez cavabı WhatsApp-da veririk. Probleminizi yazın, zəng sifariş edin və ya ofisimizə gəlin.">
        <a href={waLink('Salam, saytınızın Əlaqə səhifəsindən yazıram')} target="_blank" rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-lg px-8 py-4 font-semibold text-white bg-green-600 hover:bg-green-700 transition-colors">
          WhatsApp-dan yazın
        </a>
      </PageHero>
      <div className="container mx-auto px-4 max-w-6xl py-16 grid lg:grid-cols-2 gap-10">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6">Əlaqə məlumatları</h2>
          <ul className="space-y-4">
            {rows.map((r) => (
              <li key={r.label} className="flex items-start gap-3 bg-white rounded-xl border border-gray-200 p-4">
                <span className="text-primary mt-0.5" aria-hidden="true">{r.icon}</span>
                <div><p className="text-sm text-gray-500">{r.label}</p><div className="font-semibold text-gray-900">{r.value}</div></div>
              </li>
            ))}
          </ul>
          <div className="mt-8 bg-white rounded-xl border border-gray-200 p-5">
            <CallbackForm topic="Əlaqə səhifəsi" location="contact_callback" />
          </div>
        </div>
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6">Probleminizi yazın</h2>
          <ProblemForm location="contact_problem_form" />
        </div>
      </div>
      <div className="container mx-auto px-4 max-w-6xl pb-16">
        <MapEmbed className="h-80 md:h-[420px] shadow-lg" />
      </div>
    </div>
  );
};

export default Contact;
