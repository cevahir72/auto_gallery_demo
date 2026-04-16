import { ContactDetailsCard } from "./contact-details-card";
import { ContactFormCard } from "./contact-form-card";
import { ContactMapCard } from "./contact-map-card";

export function ContactMainSection() {
  return (
    <section className="relative z-20 mx-auto -mt-20 mb-20 max-w-7xl px-6">
      <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactFormCard />
        </div>
        <div className="flex flex-col gap-8 lg:col-span-5">
          <ContactDetailsCard />
          <ContactMapCard />
        </div>
      </div>
    </section>
  );
}