import { apiClient } from "./client";

const DEFAULT_CAR_IMAGE = "https://placehold.co/1200x800/e7edf4/0f172a?text=Elite+Motors";

type PublicCarSpecIcon = "local_gas_station" | "settings" | "speed";

interface RawCarAttribute {
  fuelType?: string | null;
  horsepower?: number | null;
  isAutomatic?: boolean;
  modelYear?: number | null;
  sahibindenLink?: string | null;
}

interface RawCarPicture {
  url: string;
}

interface RawCarModel {
  name: string;
}

interface RawCar {
  attributes?: RawCarAttribute[];
  carModel?: RawCarModel;
  id: number;
  isFeatured: boolean;
  pictures?: RawCarPicture[];
  price: string;
  title: string;
}

export interface PublicInventoryCar {
  alt: string;
  condition?: string;
  id: number;
  image: string;
  price: string;
  sahibindenLink?: string;
  specs: Array<{
    icon: PublicCarSpecIcon;
    value: string;
  }>;
  title: string;
  year: string;
}

export interface PublicFeaturedCar {
  alt: string;
  href: string;
  id: number;
  image: string;
  price: string;
  title: string;
  variant: "compact" | "featured";
  yearLabel: string;
}

const formatPrice = (price: string) => {
  const numericPrice = Number(price);

  if (!Number.isFinite(numericPrice)) {
    return price;
  }

  return new Intl.NumberFormat("tr-TR", {
    currency: "TRY",
    maximumFractionDigits: 0,
    style: "currency",
  }).format(numericPrice);
};

const translateFuelType = (fuelType?: string | null) => {
  switch (fuelType?.toLowerCase()) {
    case "gasoline":
      return "Benzin";
    case "diesel":
      return "Dizel";
    case "hybrid":
      return "Hibrit";
    case "electric":
      return "Elektrik";
    default:
      return fuelType ?? "Yakit";
  }
};

const mapSpecs = (attribute?: RawCarAttribute) => {
  const specs: PublicInventoryCar["specs"] = [];

  if (attribute?.horsepower) {
    specs.push({ icon: "speed", value: `${attribute.horsepower} HP` });
  }

  specs.push({ icon: "settings", value: attribute?.isAutomatic ? "Otomatik" : "Manuel" });

  specs.push({ icon: "local_gas_station", value: translateFuelType(attribute?.fuelType) });

  return specs;
};

const mapInventoryCar = (car: RawCar): PublicInventoryCar => {
  const primaryAttribute = car.attributes?.[0];
  const modelName = car.carModel?.name ? ` ${car.carModel.name}` : "";

  return {
    alt: `${car.title}${modelName} premium arac ilani`,
    condition: car.isFeatured ? "Vitrin" : undefined,
    id: car.id,
    image: car.pictures?.[0]?.url ?? DEFAULT_CAR_IMAGE,
    price: formatPrice(car.price),
    sahibindenLink: primaryAttribute?.sahibindenLink ?? undefined,
    specs: mapSpecs(primaryAttribute),
    title: car.title,
    year: String(primaryAttribute?.modelYear ?? "Guncel"),
  };
};

const mapFeaturedCar = (car: RawCar, index: number): PublicFeaturedCar => {
  const primaryAttribute = car.attributes?.[0];

  return {
    alt: `${car.title} vitrin araci`,
    href: `/cars/${car.id}`,
    id: car.id,
    image: car.pictures?.[0]?.url ?? DEFAULT_CAR_IMAGE,
    price: formatPrice(car.price),
    title: car.title,
    variant: index === 0 ? "featured" : "compact",
    yearLabel: primaryAttribute?.modelYear ? `${primaryAttribute.modelYear} MODEL` : "PREMIUM SECIM",
  };
};

export const publicCarsService = {
  async listFeatured() {
    const response = await apiClient.get<RawCar[]>("/cars/featured");

    return response.data.map(mapFeaturedCar);
  },
  async listInventory() {
    const response = await apiClient.get<RawCar[]>("/cars");

    return response.data.map(mapInventoryCar);
  },
};