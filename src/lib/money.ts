import type { CurrencyOption, PublicSettings } from "./settings/defaults";

type Localization = PublicSettings["localization"];

/** Converts an amount stored in the base currency into the chosen display currency. */
export function convertFromBase(amount: number, to: CurrencyOption | undefined): number {
  if (!to || !Number.isFinite(amount)) return amount;
  return amount * to.rate;
}

/**
 * Formats an amount stored in the base currency for display.
 * Amounts in the database are always in the base currency; display conversion is only visual.
 */
export function formatMoney(
  amount: number | string | null | undefined,
  localization: Localization,
  displayCode?: string,
): string {
  const value = Number(amount ?? 0);
  const code = displayCode || localization.defaultDisplayCurrency || localization.baseCurrency;
  const currency =
    localization.currencies.find((c) => c.code === code) ??
    localization.currencies.find((c) => c.code === localization.baseCurrency) ??
    { code: "BDT", symbol: "৳", rate: 1, decimals: 2, name: "" };

  const converted = convertFromBase(Number.isFinite(value) ? value : 0, currency);
  const formatted = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: currency.decimals,
    maximumFractionDigits: currency.decimals,
  }).format(converted);

  return `${currency.symbol}${formatted}`;
}
