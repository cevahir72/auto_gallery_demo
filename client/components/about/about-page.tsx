import { AboutCtaSection } from "./about-cta-section";
import { AboutHero } from "./about-hero";
import { AboutMissionSection } from "./about-mission-section";
import { AboutShowroomSection } from "./about-showroom-section";
import { AboutStorySection } from "./about-story-section";
import { AboutValuesSection } from "./about-values-section";

export function AboutPageContent() {
  return (
    <>
      <AboutHero />
      <AboutStorySection />
      <AboutMissionSection />
      <AboutValuesSection />
      <AboutShowroomSection />
      <AboutCtaSection />
    </>
  );
}