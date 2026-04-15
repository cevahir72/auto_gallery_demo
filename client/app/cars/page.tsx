import { InventoryPage } from "@/components/cars/inventory-page";
import { SiteShell } from "@/components/site/site-shell";

export default function CarsPage() {
  return (
    <SiteShell
      activeHref="/cars"
      contentClassName="flex-grow px-8 pt-24 pb-20"
      footerProps={{
        brandAlignClassName: "items-start",
        iconNames: ["share", "mail"],
        linksGapClassName: "gap-8",
      }}
    >
      <InventoryPage />
    </SiteShell>
  );
}