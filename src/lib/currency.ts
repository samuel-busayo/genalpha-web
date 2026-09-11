/**
 * Currency conversion and formatting utilities for GenAlpha EdTech
 * Handles NGN (primary) <-> USD conversions adhering to current market exchange rates.
 */

// Current baseline market exchange rate (USD to NGN)
export const DEFAULT_USD_NGN_EXCHANGE_RATE = 1326.03;

/**
 * Converts Nigerian Naira (NGN) to US Dollars (USD).
 * Returns the value rounded to 2 decimal places.
 */
export function convertNgnToUsd(
  ngnAmount: number | null | undefined,
  exchangeRate: number = DEFAULT_USD_NGN_EXCHANGE_RATE
): number {
  if (!ngnAmount || ngnAmount <= 0) return 0;
  const rate = exchangeRate > 0 ? exchangeRate : DEFAULT_USD_NGN_EXCHANGE_RATE;
  return Math.round((ngnAmount / rate) * 100) / 100;
}

/**
 * Converts US Dollars (USD) to Nigerian Naira (NGN).
 * Returns rounded to the nearest 100 NGN for clean pricing.
 */
export function convertUsdToNgn(
  usdAmount: number | null | undefined,
  exchangeRate: number = DEFAULT_USD_NGN_EXCHANGE_RATE
): number {
  if (!usdAmount || usdAmount <= 0) return 0;
  const rate = exchangeRate > 0 ? exchangeRate : DEFAULT_USD_NGN_EXCHANGE_RATE;
  return Math.round((usdAmount * rate) / 100) * 100;
}

/**
 * Formats a NGN amount as `₦5,000`
 */
export function formatNgn(amount: number | null | undefined): string {
  if (amount == null) return "—";
  return `₦${Math.round(amount).toLocaleString()}`;
}

/**
 * Formats a USD amount as `$3.77` or `$4` if whole
 */
export function formatUsd(amount: number | null | undefined): string {
  if (amount == null) return "—";
  const rounded = Math.round(amount * 100) / 100;
  // If exact whole number, omit trailing .00 for brevity, otherwise display 2 decimals
  const isWhole = rounded % 1 === 0;
  return `$${isWhole ? rounded.toString() : rounded.toFixed(2)}`;
}

/**
 * Formats course price display for course cards and listings.
 * Displays: `₦5,000 / $3.77/hr`
 * If USD is not provided or if dynamic calculation is desired,
 * it derives USD directly from NGN using the current rate.
 */
export function formatDualPrice(
  ngn: number | null | undefined,
  usd?: number | null | undefined,
  exchangeRate: number = DEFAULT_USD_NGN_EXCHANGE_RATE
): string {
  if (!ngn && !usd) return "Contact for pricing";

  if (ngn) {
    const computedUsd = usd && usd > 0 ? usd : convertNgnToUsd(ngn, exchangeRate);
    return `${formatNgn(ngn)} / ${formatUsd(computedUsd)}/hr`;
  }

  if (usd) {
    return `${formatUsd(usd)}/hr`;
  }

  return "Contact for pricing";
}
