"use client";

import { useMemo, useState } from "react";

import { SymbolIcon } from "@/components/shared/symbol-icon";

const WHATSAPP_NUMBER = "905449622337";

export function ContactFormCard() {
  const [formValues, setFormValues] = useState({
    email: "",
    fullName: "",
    message: "",
    subject: "",
  });

  const whatsappUrl = useMemo(() => {
    const lines = [
      "Merhaba Elite Motors,",
      formValues.fullName.trim() ? `Ad Soyad: ${formValues.fullName.trim()}` : null,
      formValues.email.trim() ? `E-posta: ${formValues.email.trim()}` : null,
      formValues.subject.trim() ? `Konu: ${formValues.subject.trim()}` : null,
      formValues.message.trim() ? `Mesaj: ${formValues.message.trim()}` : null,
    ].filter(Boolean);

    const message = lines.length > 1
      ? lines.join("\n")
      : "Merhaba Elite Motors, envanteriniz hakkinda bilgi almak istiyorum.";

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }, [formValues]);

  return (
    <div className="rounded-lg bg-surface-container-lowest p-8 shadow-sm md:p-12">
      <h2 className="mb-2 text-3xl font-bold tracking-tight text-on-surface">Mesaj Gonderin</h2>
      <p className="mb-10 text-sm text-on-surface-variant md:text-base">
        Premium envanterimiz hakkinda bilgi alin veya ozel gorusme talep edin.
      </p>
      <form className="space-y-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <LabeledInput
            label="Ad Soyad"
            onChange={(value) => setFormValues((current) => ({ ...current, fullName: value }))}
            placeholder="Mehmet Yilmaz"
            type="text"
            value={formValues.fullName}
          />
          <LabeledInput
            label="E-posta"
            onChange={(value) => setFormValues((current) => ({ ...current, email: value }))}
            placeholder="mehmet@example.com"
            type="email"
            value={formValues.email}
          />
        </div>
        <LabeledInput
          label="Konu"
          onChange={(value) => setFormValues((current) => ({ ...current, subject: value }))}
          placeholder="Arac talebi"
          type="text"
          value={formValues.subject}
        />
        <div className="space-y-1">
          <label className="font-label text-xs font-semibold uppercase tracking-[0.16em] text-outline">
            Mesaj
          </label>
          <textarea
            className="w-full resize-none rounded-lg border-none bg-surface-container-low p-4 text-on-surface transition-all focus:ring-2 focus:ring-primary"
            onChange={(event) =>
              setFormValues((current) => ({ ...current, message: event.target.value }))
            }
            placeholder="Mesajinizi yazin..."
            rows={5}
            value={formValues.message}
          />
        </div>
        <a
          className="group flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-5 text-lg font-bold text-on-primary transition-all hover:bg-primary-container"
          href={whatsappUrl}
          rel="noreferrer"
          target="_blank"
        >
          WhatsApp ile Mesaj Gonder
          <SymbolIcon className="transition-transform group-hover:translate-x-1" name="arrow_forward" />
        </a>
        <p className="text-center text-xs text-on-surface-variant">
          Formdaki bilgileriniz WhatsApp mesaji olarak +90 544 962 2337 numarasina hazirlanir.
        </p>
      </form>
    </div>
  );
}

interface LabeledInputProps {
  label: string;
  onChange: (value: string) => void;
  placeholder: string;
  type: string;
  value: string;
}

function LabeledInput({ label, onChange, placeholder, type, value }: LabeledInputProps) {
  return (
    <div className="space-y-1">
      <label className="font-label text-xs font-semibold uppercase tracking-[0.16em] text-outline">
        {label}
      </label>
      <input
        className="w-full rounded-lg border-none bg-surface-container-low p-4 text-on-surface transition-all focus:ring-2 focus:ring-primary"
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        type={type}
        value={value}
      />
    </div>
  );
}