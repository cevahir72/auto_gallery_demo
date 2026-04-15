export function AboutCtaSection() {
  return (
    <section className="bg-surface py-32">
      <div className="container mx-auto px-8 text-center">
        <div className="mx-auto max-w-2xl">
          <h2 className="mb-6 font-headline text-4xl font-bold text-primary">
            Mükemmelliği Yakından Tanıyın
          </h2>
          <p className="mb-10 text-lg text-on-surface-variant">
            Envanterimizi keşfetmek veya özel bir showroom randevusu oluşturmak için bizimle
            iletişime geçin.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <button className="rounded-[0.5rem] bg-primary px-10 py-4 font-bold tracking-tight text-on-primary transition-all hover:bg-primary-container">
              Envantere Göz At
            </button>
            <button className="rounded-[0.5rem] bg-surface-container-highest px-10 py-4 font-bold tracking-tight text-on-surface transition-all hover:bg-surface-container-high">
              Randevu Al
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}