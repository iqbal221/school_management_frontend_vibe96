export const INTL_LOCALE: Record<string, string> = {
  en: "en-US",
  bn: "bn-BD",
};

// Latin digits keep amounts and dates unambiguous for accounts and receipts.
// Remove "-u-nu-latn" if you want Bangla digits (০১২…) in the interface.
const LATIN_DIGITS = "-u-nu-latn";

export type FormatConfig = {
  language: string;
  currencySymbol: string;
  currencyDecimals: number;
  timezone: string;
  dateFormat: "DD/MM/YYYY" | "MM/DD/YYYY" | "YYYY-MM-DD";
};

export function createFormatters(cfg: FormatConfig) {
  const numberFormat = new Intl.NumberFormat(
    (INTL_LOCALE[cfg.language] ?? "en-US") + LATIN_DIGITS,
    {
      minimumFractionDigits: cfg.currencyDecimals,
      maximumFractionDigits: cfg.currencyDecimals,
    },
  );

  const dateParts = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: cfg.timezone,
  });

  const money = (amount: number) => {
    const sign = amount < 0 ? "-" : "";
    return `${sign}${cfg.currencySymbol}${numberFormat.format(Math.abs(amount))}`;
  };

  const date = (value: string | Date) => {
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return "—";

    const p = Object.fromEntries(
      dateParts.formatToParts(d).map((part) => [part.type, part.value]),
    ) as { day: string; month: string; year: string };

    switch (cfg.dateFormat) {
      case "MM/DD/YYYY":
        return `${p.month}/${p.day}/${p.year}`;
      case "YYYY-MM-DD":
        return `${p.year}-${p.month}-${p.day}`;
      default:
        return `${p.day}/${p.month}/${p.year}`;
    }
  };

  return { money, date };
}