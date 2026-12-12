// Sadə səhifələr üçün başlıq bloku
const PageHero = ({ title, text, children }) => (
  <section className="py-14 md:py-20 bg-gradient-to-b from-secondary via-primary to-secondary text-white">
    <div className="container mx-auto px-4 max-w-4xl text-center">
      <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">{title}</h1>
      {text && <p className="mt-5 text-lg text-slate-200">{text}</p>}
      {children}
    </div>
  </section>
);

export default PageHero;
