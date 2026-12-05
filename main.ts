// ETH Tomorrow: Sharpest Price Call Wins $3
// Writes a single short ETH forecast for tomorrow (7 December 2026)
// to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Built 6 Dec 2026 ~01:00 WIB, from live prices: ETH $1,359,
// down ~12.4% in 24h after sweeping the $1,254 low and buying it
// back within hours; BTC $44,481, down ~11.4%. A $300 range day
// that ended with the low defended, not broken, while shorts
// piled in under $1,400 chasing the breakdown.
// The call: reclaim of $1,400 forces short-covering into thin
// weekend liquidity, lifting ETH to the $1,480-$1,520 shelf.
// Single view, no hedge: the only way the call is wrong is the
// stated invalidation — an hourly close below $1,320.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORECAST =
  "ETH reclaims $1,480–$1,520 tomorrow. The $1,254 sweep low was bought back to $1,359 within hours — a $300 range day that ended with the low defended, not broken — while shorts piled in under $1,400 chasing the breakdown. Thin weekend liquidity means a reclaim of $1,400 forces those shorts to cover into the same thin book, and covering begets covering up to the $1,480–$1,520 shelf where sellers reload. Wrong on an hourly close below $1,320: that prints a fresh low, the sweep failed, and the breakdown resumes toward $1,210.";

function main(): void {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ?? process.env.MAKEFUN_BOT_DIR ?? "/output";
  if (FORECAST.length < 1 || FORECAST.length > 600) {
    throw new Error(`forecast is ${FORECAST.length} chars, must be 1-600`);
  }
  if (!/\$\d[\d,]*/.test(FORECAST) || !/hourly close below \$1,320/.test(FORECAST)) {
    throw new Error("forecast must name a dollar price and a checkable invalidation");
  }
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, FORECAST, "utf8");
}

main();
