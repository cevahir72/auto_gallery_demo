import Image from "next/image";

export function AboutStorySection() {
  return (
    <section className="bg-surface py-24">
      <div className="container mx-auto px-8">
        <div className="grid grid-cols-1 items-center gap-16 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="relative rounded-[0.5rem] bg-surface-container-lowest p-12">
              <div className="absolute -top-6 -left-6 h-24 w-24 rounded-full bg-primary-container/10 blur-3xl" />
              <h2 className="mb-8 font-headline text-4xl font-bold tracking-tight text-primary">
                Hikayemiz
              </h2>
              <div className="space-y-6 text-lg leading-relaxed text-on-surface-variant">
                <p>
                  Elite Motors, bir galeriden daha fazlası olarak doğdu. 1994 yılında kurulan
                  vizyonumuz, otomobili sadece bir ulaşım aracı değil, bir mühendislik sanatı
                  olarak konumlandırmaktı.
                </p>
                <p>
                  Çeyrek asrı aşkın süredir, dünyanın en seçkin markalarını titizlikle seçerek
                  koleksiyonumuza dahil ediyoruz. Her bir araç, kalite standartlarımızın en üst
                  seviyesini temsil eden birer başyapıttır.
                </p>
                <p>
                  Bugün, Türkiye&apos;nin en prestijli otomotiv destinasyonlarından biri olarak,
                  güven ve zarafet üzerine inşa edilmiş sarsılmaz bir bağla müşterilerimize hizmet
                  vermeye devam ediyoruz.
                </p>
              </div>
            </div>
          </div>
          <div className="md:col-span-5">
            <div className="group relative aspect-[4/5] overflow-hidden rounded-[0.5rem] bg-surface-container-low shadow-2xl">
              <Image
                alt="Interior of a luxury car dealership with modern minimalist architecture, high ceilings, and polished concrete floors displaying vintage cars"
                className="object-cover grayscale transition-all duration-700 group-hover:grayscale-0"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwfynf_h03hVTToNX2Asl0e0S5BsTizQBVAKhizN3Cillip6sG35kBUCL-7ghKeRDfcNutBQAvqxoadtSg1hhBj25lqidBJITr7arkvc6dst3BqAv40sse2Wxqd3EDNR-EFHMZzg67uLeH1qcQGG8nMCyXK1UnUKVhFYn3MHKIboFt_o3yfYjT7_0EmSY2xINLLLlTiKDD1MQqxuZBMcIcKfx9hy8zzApm_DCGuFblteft7jnKN0m7E1Z6FwjkTxc6OC9loNeLl4Vl"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 mix-blend-multiply transition-opacity group-hover:opacity-100" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}