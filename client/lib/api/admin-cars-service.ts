import { apiClient } from "./client";

export interface AdminCarModelOption {
  id: number;
  name: string;
}

interface RawCarAttribute {
  description: string | null;
  doorCount: number | null;
  fuelConsumption: string | null;
  fuelType: string;
  horsepower: number | null;
  id: number;
  isAutomatic: boolean;
  modelYear: number;
  name: string;
  sahibindenLink: string | null;
  tramerLink: string | null;
}

interface RawCarPicture {
  id: number;
  url: string;
}

interface RawCar {
  attributes?: RawCarAttribute[];
  carModel?: AdminCarModelOption;
  carModelId: number;
  id: number;
  isFeatured: boolean;
  pictures?: RawCarPicture[];
  price: string;
  title: string;
}

export interface AdminCarFormValues {
  carModelId: string;
  description: string;
  doorCount: string;
  fuelConsumption: string;
  fuelType: string;
  horsepower: string;
  isAutomatic: boolean;
  isFeatured: boolean;
  modelYear: string;
  name: string;
  price: string;
  replacePictures: boolean;
  sahibindenLink: string;
  title: string;
  tramerLink: string;
}

export interface AdminCarRecord {
  carModelId: number;
  carModelName: string;
  description: string;
  doorCount: number | null;
  fuelConsumption: string;
  fuelType: string;
  horsepower: number | null;
  id: number;
  imageUrls: string[];
  isAutomatic: boolean;
  isFeatured: boolean;
  modelYear: number | null;
  name: string;
  price: string;
  sahibindenLink: string;
  title: string;
  tramerLink: string;
}

export const emptyAdminCarFormValues: AdminCarFormValues = {
  carModelId: "",
  description: "",
  doorCount: "",
  fuelConsumption: "",
  fuelType: "Gasoline",
  horsepower: "",
  isAutomatic: true,
  isFeatured: false,
  modelYear: "",
  name: "",
  price: "",
  replacePictures: false,
  sahibindenLink: "",
  title: "",
  tramerLink: "",
};

const mapCarRecord = (car: RawCar): AdminCarRecord => {
  const primaryAttribute = car.attributes?.[0];

  return {
    carModelId: car.carModel?.id ?? car.carModelId,
    carModelName: car.carModel?.name ?? "Unknown model",
    description: primaryAttribute?.description ?? "",
    doorCount: primaryAttribute?.doorCount ?? null,
    fuelConsumption: primaryAttribute?.fuelConsumption ?? "",
    fuelType: primaryAttribute?.fuelType ?? "",
    horsepower: primaryAttribute?.horsepower ?? null,
    id: car.id,
    imageUrls: (car.pictures ?? []).map((picture) => picture.url),
    isAutomatic: primaryAttribute?.isAutomatic ?? false,
    isFeatured: car.isFeatured,
    modelYear: primaryAttribute?.modelYear ?? null,
    name: primaryAttribute?.name ?? "",
    price: car.price,
    sahibindenLink: primaryAttribute?.sahibindenLink ?? "",
    title: car.title,
    tramerLink: primaryAttribute?.tramerLink ?? "",
  };
};

const appendIfPresent = (formData: FormData, key: string, value: string) => {
  if (value.trim()) {
    formData.append(key, value.trim());
  }
};

const createCarFormData = (values: AdminCarFormValues, files: File[]) => {
  const formData = new FormData();

  formData.append("title", values.title.trim());
  formData.append("price", values.price.trim());
  formData.append("carModelId", values.carModelId);
  formData.append("isFeatured", String(values.isFeatured));
  formData.append("name", values.name.trim());
  formData.append("modelYear", values.modelYear.trim());
  formData.append("isAutomatic", String(values.isAutomatic));
  formData.append("fuelType", values.fuelType.trim());
  formData.append("replacePictures", String(values.replacePictures));

  appendIfPresent(formData, "horsepower", values.horsepower);
  appendIfPresent(formData, "doorCount", values.doorCount);
  appendIfPresent(formData, "fuelConsumption", values.fuelConsumption);
  appendIfPresent(formData, "tramerLink", values.tramerLink);
  appendIfPresent(formData, "sahibindenLink", values.sahibindenLink);
  appendIfPresent(formData, "description", values.description);

  files.forEach((file) => {
    formData.append("images", file);
  });

  return formData;
};

export const adminCarsService = {
  async create(values: AdminCarFormValues, files: File[]) {
    const response = await apiClient.post<RawCar>("/cars", createCarFormData(values, files), {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return mapCarRecord(response.data);
  },
  async delete(carId: number) {
    await apiClient.delete(`/cars/${carId}`);
  },
  async list() {
    const response = await apiClient.get<RawCar[]>("/cars");

    return response.data.map(mapCarRecord);
  },
  async update(carId: number, values: AdminCarFormValues, files: File[]) {
    const response = await apiClient.put<RawCar>(`/cars/${carId}`, createCarFormData(values, files), {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return mapCarRecord(response.data);
  },
};

export const adminCarModelsService = {
  async list() {
    const response = await apiClient.get<AdminCarModelOption[]>("/car-models");

    return response.data;
  },
};

export const toAdminCarFormValues = (car: AdminCarRecord): AdminCarFormValues => ({
  carModelId: String(car.carModelId),
  description: car.description,
  doorCount: car.doorCount === null ? "" : String(car.doorCount),
  fuelConsumption: car.fuelConsumption,
  fuelType: car.fuelType,
  horsepower: car.horsepower === null ? "" : String(car.horsepower),
  isAutomatic: car.isAutomatic,
  isFeatured: car.isFeatured,
  modelYear: car.modelYear === null ? "" : String(car.modelYear),
  name: car.name,
  price: car.price,
  replacePictures: false,
  sahibindenLink: car.sahibindenLink,
  title: car.title,
  tramerLink: car.tramerLink,
});