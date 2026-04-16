import Image from "next/image";

import type { AdminCarRecord } from "@/lib/api/admin-cars-service";

import { SymbolIcon } from "@/components/shared/symbol-icon";

interface AdminListingsSectionProps {
  cars: AdminCarRecord[];
  deletingCarId: number | null;
  onDelete: (car: AdminCarRecord) => void;
  onEdit: (car: AdminCarRecord) => void;
}

export function AdminListingsSection({
  cars,
  deletingCarId,
  onDelete,
  onEdit,
}: AdminListingsSectionProps) {
  return (
    <section className="space-y-8">
      <div className="flex items-end justify-between">
        <div className="space-y-1">
          <h4 className="text-xl font-bold text-primary">Guncel Ilanlar</h4>
          <p className="font-label text-sm text-secondary">{cars.length} arac gosteriliyor</p>
        </div>
      </div>
      <div className="overflow-hidden rounded-lg bg-surface-container-lowest shadow-[0_12px_32px_-4px_rgba(25,28,30,0.06)]">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-none bg-surface-container-low">
              {[
                "Arac",
                "Model",
                "Ozellikler",
                "Fiyat",
                "Durum",
                "Islemler",
              ].map((heading, index) => (
                <th
                  key={heading}
                  className={`px-8 py-5 font-label text-xs font-bold uppercase tracking-[0.2em] text-secondary ${index === 5 ? "text-right" : ""}`}
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y-0">
            {cars.length === 0 ? (
              <tr>
                <td className="px-8 py-12 text-center text-sm text-secondary" colSpan={6}>
                  Arac bulunamadi. Paneli doldurmak icin ilk ilaninizi olusturun.
                </td>
              </tr>
            ) : null}
            {cars.map((row, index) => (
              <tr
                key={row.id}
                className={`${index % 2 === 1 ? "bg-surface-container-low" : ""} transition-colors hover:bg-surface-container-low/50`}
              >
                <td className="px-8 py-4">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-16 overflow-hidden rounded-lg bg-surface-container-high">
                      <Image
                        alt={row.title}
                        className="h-full w-full object-cover"
                        height={40}
                        src={row.imageUrls[0] ?? "https://lh3.googleusercontent.com/aida-public/AB6AXuCwRvzU1aFrGIlKXO1OeNw_CDdmOfQbPxfku7mgWeOyK_bXjxbAPABupiY7wDH9tvaCnESr64NGCYSOuEqKOB0fGIcTFSMi577x7_c23eSDIJoLsdbnrHI1ypUl1RLbfYXL_9vAH254Su-NEZw3bXaja0C4pJLdPON4SA7NPfaLG7Sj2qdnPk0XSHSxxtfOn_5hVEFae72goktlP8P6MgGqsnRAc5JQk8-EIxk4US_00UDbsinb9T30U-Lg31AywDA_Wx006STTc7TX"}
                        width={64}
                      />
                    </div>
                    <div>
                      <p className="font-bold text-primary">{row.title}</p>
                      <p className="font-label text-xs text-secondary">
                        {row.modelYear ?? "Yil yok"} • {row.imageUrls.length} gorsel
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-4 font-label text-sm text-on-surface">{row.carModelName}</td>
                <td className="px-8 py-4 font-label text-sm text-on-surface">
                  {row.fuelType || "Yakit bilgisi yok"}
                  <div className="text-xs text-secondary">
                    {row.isAutomatic ? "Otomatik" : "Manuel"}
                    {row.horsepower ? ` • ${row.horsepower} BG` : ""}
                  </div>
                </td>
                <td className="px-8 py-4 font-bold text-primary">₺{Number(row.price).toLocaleString("tr-TR")}</td>
                <td className="px-8 py-4">
                  <span
                    className={`rounded px-2 py-1 font-label text-[10px] font-bold uppercase tracking-tight ${row.isFeatured ? "bg-green-50 text-green-700" : "bg-blue-50 text-blue-700"}`}
                  >
                    {row.isFeatured ? "One Cikan" : "Standart"}
                  </span>
                </td>
                <td className="px-8 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button
                      className="rounded-lg p-2 text-secondary transition-all hover:bg-surface-container-high hover:text-primary"
                      onClick={() => onEdit(row)}
                      title="Ilani Duzenle"
                      type="button"
                    >
                      <SymbolIcon name="edit" size={18} />
                    </button>
                    <button
                      className="rounded-lg p-2 text-secondary transition-all hover:bg-error-container/20 hover:text-error disabled:opacity-50"
                      disabled={deletingCarId === row.id}
                      onClick={() => onDelete(row)}
                      title="Ilani Sil"
                      type="button"
                    >
                      <SymbolIcon name="delete" size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex items-center justify-between border-t border-surface-container-high bg-surface-container-lowest px-8 py-6">
          <p className="font-label text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
            {cars.length} kayit yuklendi
          </p>
          <div className="flex items-center gap-2 text-xs text-secondary">
            <SymbolIcon name="history" size={14} />
            Canli envanter API uzerinden esitlendi
          </div>
        </div>
      </div>
    </section>
  );
}