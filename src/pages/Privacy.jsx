import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { pageDates, formatAzDate } from '../data/pageDates';
import { contactEmail } from '../data/siteExtras';

const S = ({ title, children }) => (
  <section className="mt-10">
    <h2 className="text-2xl font-bold text-primary mb-3">{title}</h2>
    <div className="space-y-3 text-gray-700 leading-relaxed">{children}</div>
  </section>
);

const Privacy = () => (
  <div className="bg-light">
    <PageHero title="Məxfilik siyasəti" text="netramarketing.az saytında hansı məlumatları topladığımız və necə istifadə etdiyimiz." />
    <article className="container mx-auto px-4 max-w-3xl py-14">
      <p className="text-sm text-gray-500">Son yenilənmə: <time dateTime={pageDates['/mexfilik-siyaseti']}>{formatAzDate(pageDates['/mexfilik-siyaseti'])}</time></p>
      <S title="Hansı məlumatları toplayırıq">
        <p>Saytdakı formaları (“Sizə zəng edək”, “Probleminizi yazın”, vakansiya və model müraciəti) doldurduğunuzda yazdığınız məlumatları alırıq: ad, telefon və ya WhatsApp nömrəsi, biznesinizin sahəsi, sosial şəbəkə linki, müraciət mətni və müraciəti göndərdiyiniz səhifə.</p>
        <p>Səbət vasitəsilə sifariş verdikdə seçdiyiniz xidmətlər və əlaqə məlumatlarınız qeyd olunur.</p>
      </S>
      <S title="Məlumatlardan necə istifadə edirik">
        <p>Bu məlumatlardan yalnız sizinlə əlaqə saxlamaq, sualınıza cavab vermək və xidmət təklifi hazırlamaq üçün istifadə edirik. Məlumatlarınızı satmırıq və reklam məqsədilə başqa şirkətlərə vermirik.</p>
      </S>
      <S title="Məlumatlar harada saxlanılır">
        <p>Formadan göndərilən müraciətlər Google-un Firebase xidmətində saxlanılır və yalnız Netra Marketing-in admin hesabı onları görə bilir. Göndər düyməsinə basdıqda WhatsApp açılır: mesajı siz özünüz göndərirsiniz və o, WhatsApp-ın qaydaları ilə ötürülür.</p>
      </S>
      <S title="Kukilər və analitika">
        <p>Saytın necə istifadə olunduğunu anlamaq üçün Google Analytics, reklamların nəticəsini ölçmək üçün Google Ads etiketindən istifadə edirik. Bu alətlər brauzerinizdə kukilər saxlaya bilər. Kukiləri brauzerinizin ayarlarından silə və ya bloklaya bilərsiniz.</p>
      </S>
      <S title="Haqlarınız">
        <p>Bizdə olan məlumatlarınızı görmək, düzəltmək və ya silinməsini istəmək üçün WhatsApp-dan (+994 51 978 49 46) və ya <a href={`mailto:${contactEmail}`} className="text-primary underline">{contactEmail}</a> ünvanından bizə yazın.</p>
      </S>
      <S title="Dəyişikliklər">
        <p>Bu siyasəti dəyişdikdə yeni versiyanı bu səhifədə yerləşdiririk. Suallarınız üçün <Link to="/elaqe" className="text-primary underline">Əlaqə səhifəsinə</Link> baxın.</p>
      </S>
    </article>
  </div>
);

export default Privacy;
