import Image from "next/image";

const featuredCards = [
  {
    title: "Grand Touring Elite",
    price: "₺12.450.000",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDIbf5R9WeV0Bkcl7kmgCcJ40wK1bn-79zraCWObSDirzu9vdo0aIqsmrVBdDbIWzu1KL3ccwkkS5YxuufD5Vw1uAZ5-GfABemFji-jmNMrZH1dbZeiP2KBvcfOFhW8qaHzBjWmNevkf49BSPh0gBifkGOx61ZIKM0iknyN8J_f3T4lo4MaAcbo2p-oTWwTkBj5QoKiICizwJlXeU_h_VOteYCEETTFXMigKLllS1_OjGoz3uuprjzHk93mEIJHJAyijr00Wc_yNm82",
    alt: "Silver luxury sports car profile shot against a clean white studio background with high-end editorial lighting",
    variant: "featured" as const,
  },
  {
    title: "Executive Series S",
    price: "₺8.200.000",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA8Mlrkg5Ak5LhUqxsz7vUu28RkysdEFLzTtmPZQx-Os7KcU1HI9S2Ze4paDVimI7IfznGRM95yjh-V9b7_LeiGzVuV7DK_LFO59aVPhrjNzE1cLAtHPmPZWVwT-fhGnd_BnjwwPDF6Z7d0QLssdp790pW2p9NZxxDFd6Jyif39W6u18KvwPUbpOZznFswnzceFXMIv2QDsSzVg0M5nawo_GcAvmcQvzneoPAsqCLoU9VHlFbbILbsLho0NVUMYjE9-t5ReUSnTRgrW",
    alt: "Front three-quarter view of a black executive luxury sedan in a dimly lit high-end garage setting",
    variant: "compact" as const,
  },
  {
    title: "Sport Utility X5",
    price: "₺9.750.000",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD0xoHWx7nDy7CSSjfdvntjMvae7cCmsnCvjuZWJvLD6FfYPbmxJnq9Fpx4IuuW-i4mXucf8DS4byEthmNBLXiy7KEzJp9P9bab-z0oomvaEbtpIY6qznKwvG8XFXfU2QNmwVrjVdowHdM26GvcN2vT1GFdU3yrna6N8duS4kw2V14EL03ckOZahIW_OoDqa4J9TMRUFpEBh3hoygJZEbwCGJ3gDie7aFwxfBEjoXDO6e_B-W5UUp4iG8B5QzxSOIFRzOlnfhFQNbev",
    alt: "Red high-performance luxury SUV parked on a coastal road at sunset with soft purple and orange sky",
    variant: "compact" as const,
  },
];

export function FeaturedListingsSection() {
  return (
    <section className="bg-surface py-24">
      <div className="mx-auto max-w-7xl px-12">
        <div className="mb-16 flex items-end justify-between">
          <div>
            <h2 className="font-headline text-4xl font-bold tracking-tighter text-on-surface">
              Current Curations
            </h2>
            <div className="mt-4 h-1 w-20 bg-primary" />
          </div>
          <button className="border-b border-primary/20 pb-1 text-sm font-bold text-primary transition-all hover:border-primary">
            View All Listings
          </button>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="group md:col-span-2">
            <FeaturedCarCard {...featuredCards[0]} />
          </div>
          <div className="group">
            <FeaturedCarCard {...featuredCards[1]} />
          </div>
          <div className="group">
            <FeaturedCarCard {...featuredCards[2]} />
          </div>
          <div className="group md:col-span-2">
            <InteriorExperienceCard />
          </div>
        </div>
      </div>
    </section>
  );
}

interface FeaturedCarCardProps {
  title: string;
  price: string;
  image: string;
  alt: string;
  variant: "featured" | "compact";
}

function FeaturedCarCard({ title, price, image, alt, variant }: FeaturedCarCardProps) {
  if (variant === "featured") {
    return (
      <div className="overflow-hidden rounded-[0.5rem] bg-surface-container-lowest transition-all duration-500 whisper-shadow">
        <div className="relative aspect-[16/9] overflow-hidden">
          <Image
            alt={alt}
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            fill
            sizes="(min-width: 768px) 66vw, 100vw"
            src={image}
          />
        </div>
        <div className="flex items-start justify-between p-8">
          <div>
            <h3 className="mb-2 font-headline text-2xl font-bold text-on-surface">{title}</h3>
            <div className="mb-4 flex gap-4">
              <span className="rounded-[0.125rem] bg-surface-container-low px-2 py-1 font-label text-xs font-semibold text-outline">
                2024 MODEL
              </span>
              <span className="rounded-[0.125rem] bg-surface-container-low px-2 py-1 font-label text-xs font-semibold text-outline">
                0 KM
              </span>
            </div>
            <button className="mt-4 rounded-[0.5rem] bg-primary px-6 py-2.5 text-sm font-bold text-on-primary">
              View Details
            </button>
          </div>
          <div className="text-right">
            <p className="mb-1 font-label text-xs text-outline">Starting From</p>
            <p className="font-headline text-3xl font-extrabold text-primary">{price}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-hidden rounded-[0.5rem] bg-surface-container-lowest transition-all duration-500 whisper-shadow">
      <div className="relative aspect-square overflow-hidden">
        <Image
          alt={alt}
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          src={image}
        />
      </div>
      <div className="p-6">
        <h3 className="mb-2 font-headline text-xl font-bold text-on-surface">{title}</h3>
        <p className="mb-6 font-headline text-xl font-bold text-primary">{price}</p>
        <button className="w-full rounded-[0.5rem] border border-outline-variant/30 px-4 py-3 text-sm font-bold text-on-surface transition-all hover:bg-surface-container-low">
          View Details
        </button>
      </div>
    </div>
  );
}

function InteriorExperienceCard() {
  return (
    <div className="flex flex-col overflow-hidden rounded-[0.5rem] bg-surface-container-low transition-all duration-500 whisper-shadow md:flex-row">
      <div className="relative aspect-video overflow-hidden md:w-1/2 md:aspect-auto">
        <Image
          alt="Macro close-up of a luxury car steering wheel and digital dashboard with glowing ambient lighting in cold blue"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBv8qHvgqIP1veP5gQq8KO3S05rHAyp_aCt0PZkM0_yZ0EnXmEHY9orlG6Ic4r8U1tZeQM-02E539hjDR_HJhdVRrEy59tmVaZANVg3hLQp8lnIOangkxZ49nNNJTBzsM3r_Vajw2HAVLnMQUnBdDZLII2ozFp0MdUoENKB2p6jVys0S2-2jEO3CkOcNJGFRNIz8nLFGsfGzAZwQOpXIRd5oQHH7JPiuK4WDMr1lAnouZAdQnEIsrb7U4rBLRrCsgp00caLjWG01Zg2"
        />
      </div>
      <div className="flex flex-col justify-center p-8 md:w-1/2">
        <h3 className="mb-4 font-headline text-2xl font-bold text-on-surface">
          The Interior Experience
        </h3>
        <p className="mb-6 text-sm leading-relaxed text-on-surface-variant">
          Our curated collection features only vehicles with the highest-grade leather,
          bespoke stitching, and cutting-edge digital integration.
        </p>
        <div className="mt-auto">
          <button className="rounded-[0.5rem] bg-primary px-6 py-2.5 text-sm font-bold text-on-primary">
            Explore Interiors
          </button>
        </div>
      </div>
    </div>
  );
}