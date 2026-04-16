"use client";

import { useEffect, useState } from "react";

import { fetchCarDetail } from "@/lib/api/car-detail-service";
import { type CarDetailData, defaultCarDetail, mergeCarDetail } from "@/lib/car-detail";

import { CarDetailActions } from "./car-detail-actions";
import { CarDetailGallery } from "./car-detail-gallery";
import { CarDetailHeader } from "./car-detail-header";
import { CarDetailPanels } from "./car-detail-panels";
import { CarDetailSpecifications } from "./car-detail-specifications";

interface CarDetailPageProps {
  carId: string;
}

export function CarDetailPage({ carId }: CarDetailPageProps) {
  const [carDetail, setCarDetail] = useState<CarDetailData>(
    mergeCarDetail(defaultCarDetail, {}, Number(carId)),
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const loadCarDetail = async () => {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        const nextCarDetail = await fetchCarDetail(carId);

        if (isMounted) {
          setCarDetail(nextCarDetail);
        }
      } catch (error) {
        if (isMounted) {
          setCarDetail(mergeCarDetail(defaultCarDetail, {}, Number(carId)));
          setErrorMessage(
            error instanceof Error ? error.message : "Arac detaylari yuklenemedi.",
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void loadCarDetail();

    return () => {
      isMounted = false;
    };
  }, [carId]);

  return (
    <div className="space-y-6">
      {errorMessage ? (
        <div className="rounded-lg bg-error-container/60 px-4 py-3 text-sm text-error">
          {errorMessage}
        </div>
      ) : null}
      {isLoading ? (
        <div className="rounded-lg bg-surface-container-low px-6 py-10 text-sm text-on-surface-variant">
          Arac detaylari yukleniyor...
        </div>
      ) : null}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <CarDetailGallery
          galleryImages={carDetail.galleryImages}
          mainImageUrl={carDetail.mainImageUrl}
          remainingPhotoCount={carDetail.remainingPhotoCount}
          title={carDetail.title}
        />
        <div className="flex flex-col lg:col-span-5">
          <div className="sticky top-24 space-y-8">
            <CarDetailHeader
              edition={carDetail.edition}
              price={carDetail.price}
              title={carDetail.title}
            />
            <CarDetailSpecifications items={carDetail.technicalSpecifications} />
            <CarDetailPanels expertise={carDetail.expertise} tramer={carDetail.tramer} />
            <CarDetailActions actions={carDetail.actions} location={carDetail.location} />
          </div>
        </div>
      </div>
    </div>
  );
}