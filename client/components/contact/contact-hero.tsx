import Image from "next/image";

export function ContactHero() {
  return (
    <header className="relative flex h-102.25 min-h-100 items-center justify-center overflow-hidden bg-primary">
      <div className="absolute inset-0 opacity-40 mix-blend-overlay">
        <Image
          alt="Luxury car in modern showroom"
          className="object-cover"
          fill
          priority
          sizes="100vw"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuATmcrdyO6mU_lovCGHyFfqmvvq-mQ4763-yAbZt_NAg2RBjnwsFMs93qKeleafLqLEDE_10LKgeY-1UtAysdfAOSBQZS7JDjAdo_UfVrnLIj0YT9tVjSQLSWxDfEAzqUbmgkDNQjivNkAz6qEMjIMMXExyLGgttcKlE76jRkCVUlNwAFbNNkNFZ56smL3tfhTzOsjKeBcHMUMe49-8lgmX_9GeC53AhiahCvhtAsK9UDVyvZIW53pOyZL2A65Q4rx22DQ4yCbADs-_"
        />
      </div>
      <div className="absolute inset-0 bg-linear-to-b from-transparent to-primary/80" />
      <div className="relative z-10 px-4 text-center">
        <h1 className="mb-4 text-5xl font-extrabold tracking-tighter text-white md:text-7xl">
          Iletisim
        </h1>
        <p className="mx-auto max-w-2xl text-xl font-light tracking-wide text-primary-fixed-dim md:text-2xl">
          Uzman ekibimizle iletisime gecin
        </p>
      </div>
    </header>
  );
}