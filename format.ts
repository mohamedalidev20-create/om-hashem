export const formatPrice = (price: number | null | undefined): string => {
  if (price === null || price === undefined) return "—";
  return `${price} ج`;
};

export const formatPriceRange = (
  variants?: { price: number | null }[]
): string => {
  if (!variants || variants.length === 0) return "—";

  const prices = variants
    .map((v) => v.price)
    .filter((p): p is number => p !== null && p !== undefined);

  if (prices.length === 0) return "—";

  const min = Math.min(...prices);
  const max = Math.max(...prices);

  if (min === max) return `${min} ج`;
  return `من ${min} ج`;
};

export const formatPhone = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, "");
  if (cleaned.startsWith("20")) return cleaned;
  if (cleaned.startsWith("0")) return `20${cleaned.slice(1)}`;
  return cleaned;
};

export const isValidEgyptPhone = (phone: string): boolean => {
  const cleaned = phone.replace(/\D/g, "");
  return /^(20|0)?1[0-2,5]\d{8}$/.test(cleaned);
};

export const cn = (...classes: (string | undefined | null | false)[]): string => {
  return classes.filter(Boolean).join(" ");
};
