import type { Lang } from "./dictionary";

const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

export function toPersianDigits(value: number | string): string {
  return String(value).replace(/[0-9]/g, (d) => PERSIAN_DIGITS[Number(d)]);
}

/** Extracts a Toman amount from a formatted price string such as "۷٬۵۵۰٬۰۰۰ تومان". */
export function parseToman(price: string | undefined): number | null {
  if (!price) return null;
  const ascii = price.replace(/[۰-۹]/g, (d) => String(PERSIAN_DIGITS.indexOf(d)));
  const digits = ascii.replace(/[^0-9]/g, "");
  return digits ? parseInt(digits, 10) : null;
}

export function formatToman(amount: number, lang: Lang): string {
  const grouped = Math.round(amount).toLocaleString("en-US");
  return lang === "fa" ? toPersianDigits(grouped).replace(/,/g, "٬") : grouped;
}
