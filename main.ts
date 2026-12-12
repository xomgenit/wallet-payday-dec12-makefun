// Your Wallet the Day After Payday: One Honest Line
// The wallet speaks for itself: what emptied it was not a spree,
// but a forgotten subscription and a promise deferred again.

import { mkdirSync, writeFileSync } from "node:fs";

const line: string =
  "I made it through payday with $3.17, a $89.50 VPN auto-renew from 2023 I forgot existed, and a screenshot of shoes I promised us 'next month, for real.'";

if (line.length > 200) {
  throw new Error(`entry line is ${line.length} chars, over the 200 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`wrote ${line.length}-char line to /output/entry.txt`);
