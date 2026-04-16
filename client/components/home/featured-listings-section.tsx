"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { publicCarsService, type PublicFeaturedCar } from "@/lib/api/public-cars-service";

export function FeaturedListingsSection() {
  const [featuredCars, setFeaturedCars] = useState<PublicFeaturedCar[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;

    setIsLoading(true);
    setLoadError(null);

    void publicCarsService
      .listFeatured()
      .then((cars) => {
        if (!isActive) {
          return;
        }

        setFeaturedCars(cars);
      })
      .catch((error) => {
        if (!isActive) {
          return;
        }

        setLoadError(error instanceof Error ? error.message : "One cikan ilanlar yuklenemedi.");
      })
      .finally(() => {
        if (isActive) {
          setIsLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  const primaryCar = featuredCars[0];
  const secondaryCars = featuredCars.slice(1, 3);

  return (
    <section className="bg-surface py-24">
      <div className="mx-auto max-w-7xl px-12">
        <div className="mb-16 flex items-end justify-between">
          <div>
            <h2 className="font-headline text-4xl font-bold tracking-tighter text-on-surface">
              One Cikan Secimler
            </h2>
            <div className="mt-4 h-1 w-20 bg-primary" />
          </div>
          <Link className="border-b border-primary/20 pb-1 text-sm font-bold text-primary transition-all hover:border-primary" href="/cars">
            Tum Ilanlari Gor
          </Link>
        </div>
        {loadError ? (
          <div className="mb-8 rounded-lg bg-error-container/60 px-4 py-3 text-sm text-error">
            {loadError}
          </div>
        ) : null}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {isLoading ? (
            <div className="md:col-span-3 rounded-lg bg-surface-container-low px-6 py-10 text-sm text-on-surface-variant">
              One cikan araclar API uzerinden yukleniyor...
            </div>
          ) : null}
          {primaryCar ? (
            <div className="group md:col-span-2">
              <FeaturedCarCard {...primaryCar} />
            </div>
          ) : null}
          {secondaryCars.map((car) => (
            <div key={car.id} className="group">
              <FeaturedCarCard {...car} />
            </div>
          ))}
          <div className="group md:col-span-2">
            <InteriorExperienceCard />
          </div>
        </div>
      </div>
    </section>
  );
}

interface FeaturedCarCardProps {
  href: string;
  title: string;
  price: string;
  image: string;
  alt: string;
  yearLabel: string;
  variant: "featured" | "compact";
}

function FeaturedCarCard({ title, price, image, alt, href, variant, yearLabel }: FeaturedCarCardProps) {
  if (variant === "featured") {
    return (
      <div className="overflow-hidden rounded-lg bg-surface-container-lowest transition-all duration-500 whisper-shadow">
        <Link className="block" href={href}>
          <div className="relative aspect-video overflow-hidden">
            <Image
              alt={alt}
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              fill
              sizes="(min-width: 768px) 66vw, 100vw"
              src={image}
            />
          </div>
        </Link>
        <div className="flex items-start justify-between p-8">
          <div>
            <Link className="mb-2 block font-headline text-2xl font-bold text-on-surface" href={href}>
              {title}
            </Link>
            <div className="mb-4 flex gap-4">
              <span className="rounded-xs bg-surface-container-low px-2 py-1 font-label text-xs font-semibold text-outline">
                {yearLabel}
              </span>
            </div>
            <Link className="mt-4 inline-flex rounded-lg bg-primary px-6 py-2.5 text-sm font-bold text-on-primary" href={href}>
              Detaylari Incele
            </Link>
          </div>
          <div className="text-right">
            <p className="mb-1 font-label text-xs text-outline">Baslangic Fiyati</p>
            <p className="font-headline text-3xl font-extrabold text-primary">{price}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-hidden rounded-lg bg-surface-container-lowest transition-all duration-500 whisper-shadow">
      <Link className="block" href={href}>
        <div className="relative aspect-square overflow-hidden">
          <Image
            alt={alt}
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            src={image}
          />
        </div>
      </Link>
      <div className="p-6">
        <Link className="mb-2 block font-headline text-xl font-bold text-on-surface" href={href}>
          {title}
        </Link>
        <p className="mb-6 font-headline text-xl font-bold text-primary">{price}</p>
        <Link className="block w-full rounded-lg border border-outline-variant/30 px-4 py-3 text-center text-sm font-bold text-on-surface transition-all hover:bg-surface-container-low" href={href}>
          Detaylari Incele
        </Link>
      </div>
    </div>
  );
}

function InteriorExperienceCard() {
  return (
    <div className="flex flex-col overflow-hidden rounded-lg bg-surface-container-low transition-all duration-500 whisper-shadow md:flex-row">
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
          Ic Mekan Deneyimi
        </h3>
        <p className="mb-6 text-sm leading-relaxed text-on-surface-variant">
          Seckimizde yalnizca en ust kalite malzeme, ozel iscilik ve ileri dijital
          teknolojilerle donatilmis araclara yer veriyoruz.
        </p>
        <div className="mt-auto">
          <button className="rounded-lg bg-primary px-6 py-2.5 text-sm font-bold text-on-primary" type="button">
            Icerigi Kesfet
          </button>
        </div>
      </div>
    </div>
  );
}