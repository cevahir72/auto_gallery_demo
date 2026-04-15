import { FeaturedListingsSection } from "@/components/home/featured-listings-section";
import { HomeHero } from "@/components/home/home-hero";
import { PartnerSection } from "@/components/home/partner-section";
import { StatsSection } from "@/components/home/stats-section";
import { SiteShell } from "@/components/site/site-shell";

export default function Home() {
  return (
    <SiteShell activeHref="/cars">
      <HomeHero />
      <FeaturedListingsSection />
      <PartnerSection />
      <StatsSection />
    </SiteShell>
  );
}