import Image from "next/image";

export function AboutShowroomSection() {
  return (
    <section className="relative overflow-hidden bg-primary py-24 text-white">
      <div className="absolute top-0 right-0 h-full w-1/3 translate-x-1/2 skew-x-12 bg-primary-container opacity-20" />
      <div className="container relative z-10 mx-auto px-8">
        <div className="flex flex-col items-center gap-16 md:flex-row">
          <div className="md:w-1/2">
            <h2 className="mb-8 font-headline text-4xl font-extrabold tracking-tighter md:text-5xl">
              Mimari Showroom Deneyimi
            </h2>
            <p className="mb-10 max-w-xl text-lg leading-relaxed text-primary-fixed-dim">
              Elite Motors Showroom&apos;u, araçlarımızın sergilendiği bir galeri olmanın ötesinde,
              her santimetrekaresi özenle tasarlanmış bir sanat merkezidir. Aydınlatmadan
              akustiğe kadar her detay, seçkin araçlarımızın ruhunu yansıtmak üzere optimize
              edilmiştir.
            </p>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div className="border-l-2 border-primary-container pl-6">
                <h5 className="mb-2 text-xl font-bold">Kişiselleştirilmiş Danışmanlık</h5>
                <p className="text-sm text-slate-400">
                  Her müşteri için özel olarak atanmış uzmanlarımızla butik hizmet anlayışı.
                </p>
              </div>
              <div className="border-l-2 border-primary-container pl-6">
                <h5 className="mb-2 text-xl font-bold">Özel Koleksiyon Yönetimi</h5>
                <p className="text-sm text-slate-400">
                  Nadir bulunan araçların temini ve koleksiyonunuz için stratejik planlama.
                </p>
              </div>
            </div>
          </div>
          <div className="md:w-1/2">
            <div className="relative">
              <Image
                alt="Modern architectural glass building at night showcasing high-end luxury vehicles with dramatic warm interior lighting"
                className="rounded-[0.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)]"
                height={720}
                sizes="(min-width: 768px) 50vw, 100vw"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBY8z1u-VCbV0hyPjCQWfHufZLTNnts8OvN6H7oaJHx7IA-5-lITg2_Ns55XKOYNvWPrctO4R_PA-8T1JdXX1s8NPu7QqTTo8gUGhStqOL9i3F4ZbRYLudxxbPPxDvUQDJvWI1kAfL5pDuS8cg96Wgd7AePRgE9kCJBAt7W6tBOkzD3whDB70b0wfzjIijviiqWFUO38avmWXXuzT51GM2SFGhGqp5BkgyoUe6rnUtLFsjp00M0WirdTSKGqQ4pZA307Y7yxnZRWHNc"
                width={960}
              />
              <div className="absolute -right-8 -bottom-8 hidden rounded-[0.5rem] bg-surface p-8 text-primary md:block">
                <span className="block text-4xl font-extrabold">25+</span>
                <span className="font-label text-xs uppercase tracking-[0.2em] text-slate-500">
                  Yıllık Tecrübe
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}