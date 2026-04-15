import { SiteShell } from "@/components/site/site-shell";

interface PagePlaceholderProps {
  activeHref: string;
  eyebrow: string;
  title: string;
  description: string;
}

export function PagePlaceholder({
  activeHref,
  eyebrow,
  title,
  description,
}: PagePlaceholderProps) {
  return (
    <SiteShell activeHref={activeHref}>
      <section className="min-h-[calc(100vh-8rem)] bg-surface py-24">
        <div className="mx-auto max-w-5xl px-12 pt-20">
          <div className="rounded-3xl border border-outline-variant/20 bg-surface-container-lowest p-10 shadow-sm md:p-16">
            <p className="mb-4 font-label text-sm uppercase tracking-[0.2em] text-primary-fixed-dim">
              {eyebrow}
            </p>
            <h1 className="mb-6 font-headline text-4xl font-extrabold tracking-tighter text-on-surface md:text-6xl">
              {title}
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-on-surface-variant">
              {description}
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}