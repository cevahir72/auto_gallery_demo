import Image from "next/image";

export function HomeHero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-primary">
      <div className="absolute inset-0 z-0">
        <Image
          alt="Modern dark blue luxury sedan parked in front of a minimalist architectural building with clean glass lines and dramatic evening lighting"
          className="object-cover opacity-60"
          fill
          priority
          sizes="100vw"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZD2flcxlmKotVt7vDBbMsBnpAzMu8j1kPCxAFfpBQm4sTgzzrKWxn089xt6YdLm5mWTKLNDfxnZIjyWTP5m9B38_f23xC2PamLG5ktLJgLzj4zS_1cPhq9DkluHw-UHUQ1Q9IwLgnA4TSmZzNSdVJSBScKgugTw_QphlCrbnYG1lb2KMurUULZdD67pCG0PtD6iWm4gbbgHxiQwx6u3gAIju2otguzuMkoqeOyWAm4zwG7DN0uxovKep1f0oy78RrDY10Uuahq0Gj"
        />
        <div className="hero-gradient absolute inset-0 opacity-40" />
      </div>
      <div className="relative z-10 mx-auto w-full max-w-7xl px-12 md:px-24">
        <div className="max-w-2xl">
          <p className="mb-4 font-label text-sm uppercase tracking-[0.2em] text-primary-fixed-dim">
            Muhendislikte Ustaligin Zirvesi
          </p>
          <h1 className="mb-6 font-headline text-5xl leading-tight font-extrabold tracking-tighter text-on-primary md:text-7xl">
            Guvenin Adresi
          </h1>
          <p className="mb-8 max-w-lg text-lg leading-relaxed text-primary-fixed-dim/80">
            Mimari dokusuyla fark yaratan showroomumuzda otomotiv dunyasinin en seckin
            araclarini kesfedin. Muhendislik burada sanatla, guven ise luksle bulusur.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="rounded-lg bg-surface-container-lowest px-8 py-4 text-sm font-bold tracking-tight text-primary transition-all hover:-translate-y-0.5" type="button">
              Envanteri Incele
            </button>
            <button className="rounded-lg border-2 border-surface-container-lowest/30 px-8 py-4 text-sm font-bold tracking-tight text-on-primary transition-all hover:bg-white/10" type="button">
              Showroomu Ziyaret Et
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}