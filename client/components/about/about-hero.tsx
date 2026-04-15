import Image from "next/image";

export function AboutHero() {
  return (
    <section className="relative flex h-[870px] items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          alt="Sleek silver luxury sports car parked in a minimalist architectural concrete structure with soft morning light casting long shadows"
          className="object-cover"
          fill
          priority
          sizes="100vw"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuA04ktP37g80BLvO39AumXCfdX5kWFVqdun9TgFjZ3CG-JCAr4dPoOZ6x3I0Ezr3h-vMY-lh5rSTupSL8Trl8DPlvyh73dWOho6tqKYNWqYj25B89EsBB9E74qilKWEeRQzQWj3WW1sWre3sXF1b3OKSlWI8ZzneuyxEGqYGvdsyiDon_GUeKTyVWLWqZ2otKs6cNVqKrCNPEI_zE_0L17ADbtKHUDvbEodSJaggLlPK0kn-jNTiebNgB4msp9LBX5MKy31urg9eFBz"
        />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,17,58,0.9)_0%,rgba(0,35,102,0.4)_100%)]" />
      </div>
      <div className="container relative z-10 mx-auto px-8">
        <div className="max-w-3xl">
          <span className="mb-4 inline-block font-label text-sm uppercase tracking-[0.2em] text-primary-fixed-dim">
            Elite Motors Mirası
          </span>
          <h1 className="mb-8 font-headline text-6xl leading-none font-extrabold tracking-tighter text-white md:text-8xl">
            Mükemmellik <br /> Yolculuğumuz
          </h1>
          <p className="max-w-xl text-xl leading-relaxed font-light text-surface-container-highest">
            Otomotiv dünyasının zirvesinde, estetiği ve performansı mimari bir vizyonla
            buluşturuyoruz.
          </p>
        </div>
      </div>
    </section>
  );
}