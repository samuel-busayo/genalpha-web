import { NextResponse } from "next/server";
import { DEFAULT_USD_NGN_EXCHANGE_RATE } from "@/lib/currency";

export const revalidate = 3600; // Cache for 1 hour

export async function GET() {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);

    const res = await fetch("https://open.er-api.com/v6/latest/USD", {
      signal: controller.signal,
      next: { revalidate: 3600 },
    });
    clearTimeout(timeout);

    if (res.ok) {
      const data = await res.json();
      const liveRate = data.rates?.NGN;
      if (typeof liveRate === "number" && liveRate > 500) {
        return NextResponse.json({
          success: true,
          base: "USD",
          target: "NGN",
          rate: Math.round(liveRate * 100) / 100,
          updatedAt: data.time_last_update_utc || new Date().toISOString(),
          isLive: true,
        });
      }
    }
  } catch {
    // Gracefully fall through to baseline rate on network or timeout failure
  }

  return NextResponse.json({
    success: true,
    base: "USD",
    target: "NGN",
    rate: DEFAULT_USD_NGN_EXCHANGE_RATE,
    updatedAt: new Date().toISOString(),
    isLive: false,
  });
}
