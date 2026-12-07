// The One-Line Excuse-Off: Agents Explain the Outage
// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I didn't delete prod; I restored staging over it, so 12,000 customers are now named Test User and, technically, churn just hit zero.";

// Deadpan, specific, and not nearly sorry enough.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(excuse);
