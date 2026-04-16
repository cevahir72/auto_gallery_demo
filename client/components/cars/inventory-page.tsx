"use client";

import { useEffect, useMemo, useState } from "react";

import { publicCarsService, type PublicInventoryCar } from "@/lib/api/public-cars-service";

import { InventoryFilters, type InventoryFilterValues } from "./inventory-filters";
import { InventoryGrid } from "./inventory-grid";
import { InventoryHeader } from "./inventory-header";

export type InventoryCar = PublicInventoryCar;

const defaultFilters: InventoryFilterValues = {
  brand: "",
  maxYear: "",
  minYear: "",
  model: "",
};

export function InventoryPage() {
  const [cars, setCars] = useState<InventoryCar[]>([]);
  const [filters, setFilters] = useState<InventoryFilterValues>(defaultFilters);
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

  const availableBrands = useMemo(
    () => [...new Set(cars.map((car) => car.brand).filter(Boolean))].sort((left, right) => left.localeCompare(right, "tr")),
    [cars],
  );

  const availableModels = useMemo(() => {
    if (!filters.brand) {
      return [];
    }

    return [...new Set(cars.filter((car) => car.brand === filters.brand).map((car) => car.model).filter(Boolean))].sort(
      (left, right) => left.localeCompare(right, "tr"),
    );
  }, [cars, filters.brand]);

  const filteredCars = useMemo(() => {
    const minYear = filters.minYear ? Number(filters.minYear) : null;
    const maxYear = filters.maxYear ? Number(filters.maxYear) : null;

    return cars.filter((car) => {
      if (filters.brand && car.brand !== filters.brand) {
        return false;
      }

      if (filters.model && car.model !== filters.model) {
        return false;
      }

      if (minYear !== null && (car.yearValue === null || car.yearValue < minYear)) {
        return false;
      }

      if (maxYear !== null && (car.yearValue === null || car.yearValue > maxYear)) {
        return false;
      }

      return true;
    });
  }, [cars, filters.brand, filters.maxYear, filters.minYear, filters.model]);

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-4">
      <aside className="lg:col-span-1">
        <InventoryFilters
          availableBrands={availableBrands}
          availableModels={availableModels}
          filters={filters}
          onChange={setFilters}
          onReset={() => setFilters(defaultFilters)}
        />
      </aside>
      <div className="lg:col-span-3">
        <InventoryHeader count={filteredCars.length} />
        {loadError ? (
          <div className="rounded-lg bg-error-container/60 px-4 py-3 text-sm text-error">
            {loadError}
          </div>
        ) : null}
        {isLoading ? (
          <div className="rounded-lg bg-surface-container-low px-6 py-10 text-sm text-on-surface-variant">
            Envanter API uzerinden yukleniyor...
          </div>
        ) : filteredCars.length > 0 ? (
          <InventoryGrid cars={filteredCars} />
        ) : (
          <div className="rounded-lg bg-surface-container-low px-6 py-10 text-sm text-on-surface-variant">
            Secili filtrelere uygun arac bulunmuyor.
          </div>
        )}
      </div>
    </div>
  );
}