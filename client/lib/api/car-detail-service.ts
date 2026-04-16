import { apiClient } from "./client";

import { defaultCarDetail, mergeCarDetail, type CarDetailData } from "@/lib/car-detail";

export async function fetchCarDetail(carId: string): Promise<CarDetailData> {
  const response = await apiClient.get<Partial<CarDetailData>>(`/cars/${carId}/detail`);

  return mergeCarDetail(defaultCarDetail, response.data, Number(carId));
}