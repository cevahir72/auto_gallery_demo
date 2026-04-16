"use client";

import { useEffect, useState } from "react";

import { publicCarsService, type PublicInventoryCar } from "@/lib/api/public-cars-service";

import { InventoryFilters } from "./inventory-filters";
import { InventoryGrid } from "./inventory-grid";
import { InventoryHeader } from "./inventory-header";

export type InventoryCar = PublicInventoryCar;

export function InventoryPage() {
  const [cars, setCars] = useState<InventoryCar[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;

    setIsLoading(true);
    setLoadError(null);

    void publicCarsService
      .listInventory()
      .then((nextCars) => {
        if (!isActive) {
          return;
        }

        setCars(nextCars);
      })
      .catch((error) => {
        if (!isActive) {
          return;
        }

        setLoadError(error instanceof Error ? error.message : "Envanter yuklenemedi.");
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

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-4">
      <aside className="lg:col-span-1">
        <InventoryFilters />
      </aside>
      <div className="lg:col-span-3">
        <InventoryHeader />
        {loadError ? (
          <div className="rounded-lg bg-error-container/60 px-4 py-3 text-sm text-error">
            {loadError}
          </div>
        ) : null}
        {isLoading ? (
          <div className="rounded-lg bg-surface-container-low px-6 py-10 text-sm text-on-surface-variant">
            Envanter API uzerinden yukleniyor...
          </div>
        ) : cars.length > 0 ? (
          <InventoryGrid cars={cars} />
        ) : (
          <div className="rounded-lg bg-surface-container-low px-6 py-10 text-sm text-on-surface-variant">
            Su anda listelenecek aktif arac bulunmuyor.
          </div>
        )}
      </div>
    </div>
  );
}