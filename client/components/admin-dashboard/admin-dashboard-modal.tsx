"use client";

import { useEffect, useMemo, useState } from "react";

import {
  emptyAdminCarFormValues,
  type AdminCarFormValues,
  type AdminCarModelOption,
} from "@/lib/api/admin-cars-service";

import { SymbolIcon } from "@/components/shared/symbol-icon";

interface AdminDashboardModalProps {
  carModels: AdminCarModelOption[];
  initialImageUrls: string[];
  initialValues?: AdminCarFormValues;
  isOpen: boolean;
  isSaving: boolean;
  mode: "create" | "edit";
  onClose: () => void;
  onSubmit: (payload: { files: File[]; values: AdminCarFormValues }) => Promise<void>;
}

export function AdminDashboardModal({
  carModels,
  initialImageUrls,
  initialValues,
  isOpen,
  isSaving,
  mode,
  onClose,
  onSubmit,
}: AdminDashboardModalProps) {
  const [values, setValues] = useState<AdminCarFormValues>(initialValues ?? emptyAdminCarFormValues);
  const [files, setFiles] = useState<File[]>([]);
  const [formError, setFormError] = useState<string | null>(null);
  const fileInputId = `${mode}-listing-images`;

  useEffect(() => {
    if (isOpen) {
      setValues(initialValues ?? emptyAdminCarFormValues);
      setFiles([]);
      setFormError(null);
    }
  }, [initialValues, isOpen]);

  const localPreviewUrls = useMemo(
    () => files.map((file) => ({ fileName: file.name, url: URL.createObjectURL(file) })),
    [files],
  );

  useEffect(() => {
    return () => {
      localPreviewUrls.forEach((preview) => {
        URL.revokeObjectURL(preview.url);
      });
    };
  }, [localPreviewUrls]);

  if (!isOpen) {
    return null;
  }

  const previewImages =
    localPreviewUrls.length > 0
      ? localPreviewUrls.map((preview) => preview.url)
      : initialImageUrls;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (mode === "edit" && values.replacePictures && files.length === 0) {
      setFormError("Mevcut galeriyi degistirmek icin en az bir yeni gorsel secin.");
      return;
    }

    setFormError(null);
    await onSubmit({ files, values });
  };

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center bg-primary/40 p-4 backdrop-blur-sm transition-opacity duration-300">
      <div className="w-full max-w-5xl overflow-hidden rounded-2xl bg-surface-container-lowest shadow-2xl">
        <div className="flex items-center justify-between border-b border-surface-container-high px-6 py-5 md:px-10 md:py-8">
          <div>
            <h3 className="text-2xl font-extrabold tracking-tight text-primary">
              {mode === "create" ? "Yeni Arac Ilani" : "Arac Ilanini Duzenle"}
            </h3>
            <p className="mt-1 text-sm text-secondary">
              Fiyat, teknik bilgiler, vitrin durumu ve galeri gorsellerini yonetin.
            </p>
          </div>
          <button className="text-secondary transition-colors hover:text-primary" onClick={onClose} type="button">
            <SymbolIcon name="close" />
          </button>
        </div>
        <div className="max-h-[80vh] overflow-y-auto p-6 md:p-10">
          <form className="grid grid-cols-1 gap-8 lg:grid-cols-[1.3fr_0.9fr]" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="md:col-span-2">
                <FieldLabel label="Arac Basligi" />
                <input
                  className="admin-modal-input"
                  onChange={(event) => setValues({ ...values, title: event.target.value })}
                  placeholder="Orn. 2024 Porsche 911 GT3"
                  required
                  type="text"
                  value={values.title}
                />
              </div>
              <div>
                <FieldLabel label="Fiyat (TL)" />
                <input
                  className="admin-modal-input"
                  min="0"
                  onChange={(event) => setValues({ ...values, price: event.target.value })}
                  placeholder="15000000"
                  required
                  step="0.01"
                  type="number"
                  value={values.price}
                />
              </div>
              <div>
                <FieldLabel label="Arac Modeli" />
                <select
                  className="admin-modal-input"
                  onChange={(event) => setValues({ ...values, carModelId: event.target.value })}
                  required
                  value={values.carModelId}
                >
                  <option value="">Model secin</option>
                  {carModels.map((carModel) => (
                    <option key={carModel.id} value={carModel.id}>
                      {carModel.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <FieldLabel label="Motor / Paket" />
                <input
                  className="admin-modal-input"
                  onChange={(event) => setValues({ ...values, name: event.target.value })}
                  placeholder="4.0L Twin Turbo"
                  required
                  type="text"
                  value={values.name}
                />
              </div>
              <div>
                <FieldLabel label="Model Yili" />
                <input
                  className="admin-modal-input"
                  max="2100"
                  min="1900"
                  onChange={(event) => setValues({ ...values, modelYear: event.target.value })}
                  placeholder="2024"
                  required
                  type="number"
                  value={values.modelYear}
                />
              </div>
              <div>
                <FieldLabel label="Yakit Turu" />
                <input
                  className="admin-modal-input"
                  onChange={(event) => setValues({ ...values, fuelType: event.target.value })}
                  placeholder="Benzin"
                  required
                  type="text"
                  value={values.fuelType}
                />
              </div>
              <div>
                <FieldLabel label="Beygir Gucu" />
                <input
                  className="admin-modal-input"
                  min="0"
                  onChange={(event) => setValues({ ...values, horsepower: event.target.value })}
                  placeholder="500"
                  type="number"
                  value={values.horsepower}
                />
              </div>
              <div>
                <FieldLabel label="Kapi Sayisi" />
                <input
                  className="admin-modal-input"
                  min="0"
                  onChange={(event) => setValues({ ...values, doorCount: event.target.value })}
                  placeholder="4"
                  type="number"
                  value={values.doorCount}
                />
              </div>
              <div>
                <FieldLabel label="Yakit Tuketimi" />
                <input
                  className="admin-modal-input"
                  onChange={(event) => setValues({ ...values, fuelConsumption: event.target.value })}
                  placeholder="8.5"
                  type="text"
                  value={values.fuelConsumption}
                />
              </div>
              <div>
                <FieldLabel label="Tramer Linki" />
                <input
                  className="admin-modal-input"
                  onChange={(event) => setValues({ ...values, tramerLink: event.target.value })}
                  placeholder="https://..."
                  type="url"
                  value={values.tramerLink}
                />
              </div>
              <div className="md:col-span-2">
                <FieldLabel label="Sahibinden Linki" />
                <input
                  className="admin-modal-input"
                  onChange={(event) => setValues({ ...values, sahibindenLink: event.target.value })}
                  placeholder="https://..."
                  type="url"
                  value={values.sahibindenLink}
                />
              </div>
              <div className="md:col-span-2">
                <FieldLabel label="Aciklama" />
                <textarea
                  className="admin-modal-input min-h-32 resize-y"
                  onChange={(event) => setValues({ ...values, description: event.target.value })}
                  placeholder="Ekspertiz veya showroom notlarini ekleyin"
                  value={values.description}
                />
              </div>
              <div className="md:col-span-2 flex flex-wrap gap-6 rounded-lg bg-surface-container-low p-4">
                <label className="flex items-center gap-3 text-sm font-medium text-on-surface">
                  <input
                    checked={values.isAutomatic}
                    onChange={(event) => setValues({ ...values, isAutomatic: event.target.checked })}
                    type="checkbox"
                  />
                  Otomatik vites
                </label>
                <label className="flex items-center gap-3 text-sm font-medium text-on-surface">
                  <input
                    checked={values.isFeatured}
                    onChange={(event) => setValues({ ...values, isFeatured: event.target.checked })}
                    type="checkbox"
                  />
                  One cikan ilan yap
                </label>
                {mode === "edit" ? (
                  <label className="flex items-center gap-3 text-sm font-medium text-on-surface">
                    <input
                      checked={values.replacePictures}
                      onChange={(event) =>
                        setValues({ ...values, replacePictures: event.target.checked })
                      }
                      type="checkbox"
                    />
                    Mevcut gorselleri degistir
                  </label>
                ) : null}
              </div>
            </div>
            <div className="space-y-5">
              <div className="rounded-lg bg-surface-container-low p-5">
                <FieldLabel label="Gorsel Yukleme" />
                <input
                  accept="image/*"
                  className="hidden"
                  id={fileInputId}
                  multiple
                  onChange={(event) => setFiles(Array.from(event.target.files ?? []))}
                  type="file"
                />
                <div className="flex flex-wrap items-center gap-3">
                  <label
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/40 bg-white/40 px-4 py-3 text-sm font-semibold text-primary shadow-sm backdrop-blur-sm transition-all hover:border-primary/25 hover:bg-white/70 hover:shadow-md"
                    htmlFor={fileInputId}
                  >
                    <SymbolIcon name="add" size={18} />
                    Dosya Sec
                  </label>
                  <div className="rounded-xl border border-outline-variant/20 bg-surface-container-lowest/70 px-4 py-3 text-sm text-secondary shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
                    {files.length > 0
                      ? `${files.length} dosya secildi`
                      : "Henuz dosya secilmedi"}
                  </div>
                </div>
                {files.length > 0 ? (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {files.map((file) => (
                      <span
                        key={file.name}
                        className="rounded-full bg-surface-container-high px-3 py-1 text-xs text-on-surface-variant"
                      >
                        {file.name}
                      </span>
                    ))}
                  </div>
                ) : null}
                <p className="mt-3 text-xs text-secondary">
                  En fazla 10 galeri gorseli yukleyin. Onizleme gondermeden once guncellenir.
                </p>
              </div>
              <div className="space-y-3 rounded-lg bg-surface-container-low p-5">
                <div className="flex items-center justify-between">
                  <FieldLabel label="Onizleme" />
                  <span className="text-xs text-secondary">{previewImages.length} gorsel</span>
                </div>
                {previewImages.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-outline/30 bg-surface-container-lowest/70 px-4 py-10 text-center text-sm text-secondary shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
                    Gorsel secildiginde burada canli onizleme gorunecek.
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    {previewImages.map((imageUrl, index) => (
                      <div
                        key={`${imageUrl}-${index}`}
                        className="aspect-4/3 rounded-lg bg-cover bg-center"
                        style={{ backgroundImage: `url(${imageUrl})` }}
                      />
                    ))}
                  </div>
                )}
              </div>
              {formError ? (
                <div className="rounded-lg bg-error-container/60 px-4 py-3 text-sm text-error">
                  {formError}
                </div>
              ) : null}
              <div className="flex gap-4">
                <button
                  className="flex-1 rounded-lg bg-primary py-4 text-sm font-bold text-white shadow-sm transition-all hover:opacity-90 active:scale-95 disabled:opacity-60"
                  disabled={isSaving}
                  type="submit"
                >
                  {isSaving ? "Kaydediliyor..." : mode === "create" ? "Ilani Yayinla" : "Degisiklikleri Kaydet"}
                </button>
                <button
                  className="rounded-lg bg-surface-container-high px-8 py-4 text-sm font-bold text-on-surface transition-colors hover:bg-surface-container-highest"
                  onClick={onClose}
                  type="button"
                >
                  Iptal
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

function FieldLabel({ label }: { label: string }) {
  return (
    <label className="mb-2 block font-label text-xs font-bold uppercase tracking-[0.2em] text-secondary">
      {label}
    </label>
  );
}