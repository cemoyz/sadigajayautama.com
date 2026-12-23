import { ProductSpec, ProductType } from "./types";

export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-")
    .replace(/^-+/, "")
    .replace(/-+$/, "");
}

export function normalizeSpecs(raw: unknown): ProductSpec[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (item): item is { label: string; value: string } =>
        typeof item === "object" &&
        item !== null &&
        "label" in item &&
        "value" in item &&
        String((item as { label: unknown }).label).trim().length > 0
    )
    .map((item) => ({
      label: String(item.label).trim(),
      value: String(item.value).trim(),
    }));
}

export function sanitizePhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("0")) {
    return `62${digits.slice(1)}`;
  }
  return digits;
}

export function buildWhatsAppUrl({
  phone,
  companyName,
  productName,
  customMessage,
}: {
  phone: string;
  companyName: string;
  productName?: string;
  customMessage?: string;
}): string {
  const cleanPhone = sanitizePhone(phone || "6281234567890");
  const message =
    customMessage ??
    (productName
      ? `Halo tim ${companyName}, saya tertarik dengan produk *${productName}* dan ingin berdiskusi lebih lanjut.`
      : `Halo tim ${companyName}, saya ingin berkonsultasi mengenai solusi produk Anda.`);
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function getWhatsAppNumberByType(
  type: ProductType,
  setting: { waSoftware: string; waHardware: string }
): string {
  if (type === "HARDWARE") {
    return setting.waHardware;
  }
  return setting.waSoftware;
}

export function formatDateID(dateStr: string | null): string {
  if (!dateStr) return "-";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return "-";
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}

export const PRODUCT_TYPE_LABELS: Record<ProductType, string> = {
  SOFTWARE: "Elektronik & IT",
  HARDWARE: "Mebeler / Perangkat",
  SERVICE: "Layanan",
};

export const PRODUCT_TYPE_BADGE_CLASSES: Record<ProductType, string> = {
  SOFTWARE: "bg-brand-light text-brand-primary border-brand-primary/15",
  HARDWARE: "bg-amber-50 text-amber-800 border-amber-200",
  SERVICE: "bg-emerald-50 text-emerald-800 border-emerald-200",
};
