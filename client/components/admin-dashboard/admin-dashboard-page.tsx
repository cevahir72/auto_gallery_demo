"use client";

import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { AdminProtectedRoute } from "@/components/admin-auth/admin-protected-route";
import { useAdminAuth } from "@/components/admin-auth/admin-auth-provider";
import {
  adminCarModelsService,
  adminCarsService,
  emptyAdminCarFormValues,
  toAdminCarFormValues,
  type AdminCarFormValues,
  type AdminCarModelOption,
  type AdminCarRecord,
} from "@/lib/api/admin-cars-service";
import { isApiErrorStatus } from "@/lib/api/client";
import { SiteFooter } from "@/components/site/site-footer";

import { AdminDashboardHeader } from "./admin-dashboard-header";
import { AdminFeedbackToast } from "./admin-feedback-toast";
import { AdminDashboardModal } from "./admin-dashboard-modal";
import { AdminDashboardSidebar } from "./admin-dashboard-sidebar";
import { AdminListingsSection } from "./admin-listings-section";
import { AdminSummaryGrid } from "./admin-summary-grid";

type ModalState =
  | { mode: "create"; car: null }
  | { mode: "edit"; car: AdminCarRecord }
  | null;

export function AdminDashboardPageContent() {
  const router = useRouter();
  const { logout, status, user } = useAdminAuth();
  const [cars, setCars] = useState<AdminCarRecord[]>([]);
  const [carModels, setCarModels] = useState<AdminCarModelOption[]>([]);
  const [isLoadingData, setIsLoadingData] = useState(true);
  const [pageError, setPageError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [modalState, setModalState] = useState<ModalState>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [deletingCarId, setDeletingCarId] = useState<number | null>(null);
  const [successToast, setSuccessToast] = useState<{
    key: number;
    message: string;
    title: string;
  } | null>(null);
  const deferredSearchQuery = useDeferredValue(searchQuery);

  useEffect(() => {
    if (!successToast) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setSuccessToast(null);
    }, 3600);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [successToast]);

  useEffect(() => {
    if (status !== "authenticated") {
      return;
    }

    setIsLoadingData(true);
    setPageError(null);

    void Promise.all([adminCarsService.list(), adminCarModelsService.list()])
      .then(([nextCars, nextCarModels]) => {
        setCars(nextCars);
        setCarModels(nextCarModels);
      })
      .catch((error) => {
        if (isApiErrorStatus(error, 401)) {
          logout();
          router.replace("/admin/login");
          return;
        }

        setPageError(error instanceof Error ? error.message : "Panel verileri yuklenemedi.");
      })
      .finally(() => {
        setIsLoadingData(false);
      });
  }, [logout, router, status]);

  const filteredCars = useMemo(() => {
    const normalizedSearch = deferredSearchQuery.trim().toLowerCase();

    if (!normalizedSearch) {
      return cars;
    }

    return cars.filter((car) => {
      const haystack = [car.title, car.carModelName, String(car.modelYear ?? "")].join(" ").toLowerCase();
      return haystack.includes(normalizedSearch);
    });
  }, [cars, deferredSearchQuery]);

  const featuredCars = cars.filter((car) => car.isFeatured).length;
  const withImages = cars.filter((car) => car.imageUrls.length > 0).length;

  const handleLogout = () => {
    logout();
    router.replace("/admin/login");
  };

  const handleDelete = async (car: AdminCarRecord) => {
    if (!window.confirm(`${car.title} silinsin mi?`)) {
      return;
    }

    setDeletingCarId(car.id);
    setPageError(null);

    try {
      await adminCarsService.delete(car.id);
      setCars((currentCars) => currentCars.filter((currentCar) => currentCar.id !== car.id));
    } catch (error) {
      if (isApiErrorStatus(error, 401)) {
        logout();
        router.replace("/admin/login");
        return;
      }

      setPageError(error instanceof Error ? error.message : "Ilan silinemedi.");
    } finally {
      setDeletingCarId(null);
    }
  };

  const handleSave = async ({ files, values }: { files: File[]; values: AdminCarFormValues }) => {
    setIsSaving(true);
    setPageError(null);

    try {
      const savedCar =
        modalState?.mode === "edit"
          ? await adminCarsService.update(modalState.car.id, values, files)
          : await adminCarsService.create(values, files);

      setCars((currentCars) => {
        if (modalState?.mode === "edit") {
          return currentCars.map((car) => (car.id === savedCar.id ? savedCar : car));
        }

        return [savedCar, ...currentCars];
      });
      setSuccessToast({
        key: Date.now(),
        message:
          modalState?.mode === "edit"
            ? "Arac ilani basariyla guncellendi."
            : "Yeni arac ilani basariyla yayina alindi.",
        title: modalState?.mode === "edit" ? "Guncelleme basarili" : "Ilan olusturuldu",
      });
      setModalState(null);
    } catch (error) {
      if (isApiErrorStatus(error, 401)) {
        logout();
        router.replace("/admin/login");
        return;
      }

      setPageError(error instanceof Error ? error.message : "Ilan kaydedilemedi.");
    } finally {
      setIsSaving(false);
    }
  };

  if (status === "authenticated" && isLoadingData) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface text-primary">
        <div className="rounded-lg bg-surface-container-lowest px-8 py-6 shadow-[0_12px_32px_-4px_rgba(25,28,30,0.06)]">
          Panel yukleniyor...
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <AdminProtectedRoute>
      <div className="flex min-h-screen bg-surface text-on-surface">
        {successToast ? (
          <AdminFeedbackToast
            message={successToast.message}
            onClose={() => setSuccessToast(null)}
            title={successToast.title}
          />
        ) : null}
        <AdminDashboardSidebar
          onCreate={() => setModalState({ car: null, mode: "create" })}
          onLogout={handleLogout}
          userEmail={user.email}
        />
        <main className="flex min-h-screen flex-1 flex-col lg:ml-64">
          <AdminDashboardHeader
            onCreate={() => setModalState({ car: null, mode: "create" })}
            onSearchChange={setSearchQuery}
            searchQuery={searchQuery}
            userEmail={user.email}
          />
          <div className="space-y-8 px-6 pb-12 lg:px-10">
            {pageError ? (
              <div className="rounded-lg bg-error-container/60 px-4 py-3 text-sm text-error">
                {pageError}
              </div>
            ) : null}
            <AdminSummaryGrid featuredCars={featuredCars} totalCars={cars.length} withImages={withImages} />
            <AdminListingsSection
              cars={filteredCars}
              deletingCarId={deletingCarId}
              onDelete={handleDelete}
              onEdit={(car) => setModalState({ car, mode: "edit" })}
            />
          </div>
          <SiteFooter
            brandAlignClassName="items-start"
            brandText="Elite Motors"
            copyText="© 2024 Elite Motors. Ayricalikli showroom deneyimi."
            copyTextClassName="font-body text-xs tracking-wide text-slate-500"
            footerClassName="mt-auto w-full bg-slate-100"
            linkClassName="font-label text-xs text-slate-500 transition-colors hover:text-blue-900"
            links={[
              { href: "#", label: "Gizlilik Politikasi" },
              { href: "#", label: "Kullanim Kosullari" },
              { href: "#", label: "Sahibinden Magazasi" },
            ]}
            linksGapClassName="gap-8"
            showIcons={false}
            wrapperClassName="flex flex-col items-center justify-between gap-4 px-12 py-8 md:flex-row"
          />
        </main>
        <AdminDashboardModal
          carModels={carModels}
          initialImageUrls={modalState?.mode === "edit" ? modalState.car.imageUrls : []}
          initialValues={modalState?.mode === "edit" ? toAdminCarFormValues(modalState.car) : emptyAdminCarFormValues}
          isOpen={modalState !== null}
          isSaving={isSaving}
          mode={modalState?.mode ?? "create"}
          onClose={() => setModalState(null)}
          onSubmit={handleSave}
        />
      </div>
    </AdminProtectedRoute>
  );
}