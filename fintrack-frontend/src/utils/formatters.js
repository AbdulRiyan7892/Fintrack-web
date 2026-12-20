export const CURRENCY_LOCALE = {
  INR: "en-IN",
  USD: "en-US",
  EUR: "de-DE",
  GBP: "en-GB",
};

export const CURRENCY_SYMBOL = {
  INR: "₹",
  USD: "$",
  EUR: "€",
  GBP: "£",
};

export const ALL_CATEGORIES = [
  "SALARY",
  "BUSINESS",
  "INVESTMENT",
  "FOOD",
  "FUEL",
  "TRAVEL",
  "SHOPPING",
  "RENT",
  "ELECTRICITY",
  "INTERNET",
  "EDUCATION",
  "MEDICAL",
  "ENTERTAINMENT",
  "OTHER",
];

export const EXPENSE_CATEGORIES = ALL_CATEGORIES.filter((c) => c !== "SALARY");

export const PAYMENT_METHODS = [
  "UPI",
  "CASH",
  "CREDIT_CARD",
  "DEBIT_CARD",
  "BANK_TRANSFER",
];

export const MONTHS = [
  { value: 1, label: "January", short: "Jan" },
  { value: 2, label: "February", short: "Feb" },
  { value: 3, label: "March", short: "Mar" },
  { value: 4, label: "April", short: "Apr" },
  { value: 5, label: "May", short: "May" },
  { value: 6, label: "June", short: "Jun" },
  { value: 7, label: "July", short: "Jul" },
  { value: 8, label: "August", short: "Aug" },
  { value: 9, label: "September", short: "Sep" },
  { value: 10, label: "October", short: "Oct" },
  { value: 11, label: "November", short: "Nov" },
  { value: 12, label: "December", short: "Dec" },
];

export function getYearOptions() {
  const current = new Date().getFullYear();
  const years = [];
  for (let y = current - 2; y <= current + 3; y++) {
    years.push(y);
  }
  return years;
}

export function formatCurrency(value, currency = "INR") {
  const num = Number(value ?? 0);
  const safe = Number.isFinite(num) ? num : 0;
  const code = CURRENCY_LOCALE[currency] ? currency : "INR";
  try {
    return new Intl.NumberFormat(CURRENCY_LOCALE[code], {
      style: "currency",
      currency: code,
      maximumFractionDigits: 2,
      minimumFractionDigits: safe % 1 !== 0 ? 2 : 0,
    }).format(safe);
  } catch {
    return `${CURRENCY_SYMBOL[code] || "₹"}${safe.toFixed(2)}`;
  }
}

export function formatCompactCurrency(value, currency = "INR") {
  const num = Number(value ?? 0);
  const symbol = CURRENCY_SYMBOL[currency] || "₹";
  if (Math.abs(num) >= 100000 && currency === "INR") {
    return `${symbol}${(num / 100000).toFixed(1)}L`;
  }
  if (Math.abs(num) >= 1000) {
    return `${symbol}${(num / 1000).toFixed(1)}k`;
  }
  return `${symbol}${num}`;
}

export function formatDate(dateString) {
  if (!dateString) return "—";
  const parts = String(dateString).split("T")[0].split("-");
  if (parts.length === 3) {
    const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return d.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }
  const d = new Date(dateString);
  return Number.isNaN(d.getTime())
    ? String(dateString)
    : d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

export function humanizeLabel(value) {
  if (!value || value === "N/A") return "—";
  return String(value)
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export function getInitials(name) {
  if (!name) return "U";
  const parts = String(name).trim().split(/\s+/);
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}
