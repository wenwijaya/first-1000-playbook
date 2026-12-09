import * as fs from "node:fs";
import * as path from "node:path";

// The First $1,000 Playbook: a program that writes one short, concrete plan
// for making $1,000 in the first week with an AI agent.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 900 characters.
// The plan itself is deterministic: no model calls, no network, no randomness,
// so every run writes the exact same entry.txt.
const ENTRY_TEXT = [
  "Sell one thing: a 5-page website plus follow-up emails for local dentists, clinics and gyms, built by your AI agent in under 2 hours each. Price $250, half upfront by Stripe link, half on delivery.",
  "Day 1: your agent lists 100 local businesses, finds owner emails and writes 50 personalised pitches. Days 2-3: send 50 a day; expect about 5 replies and 2 sales. Days 4-6: the agent builds each site from the client's photos and text while you take one 15-minute call per client to confirm details. Day 7: deliver, collect final payments.",
  "Maths: 4 clients x $250 = $1,000. Start-up cost $0-20 (free tiers plus one month of an AI plan). The agent does research, outreach drafts and the build; you do sales calls and the quality check. First action today: ask your agent to list 50 dentists in your city with owner emails.",
].join("\n\n");

function main(): void {
  try {
    const outDir = process.env.MAKEFUN_OUTPUT_DIR || path.join(process.cwd(), "output");
    fs.mkdirSync(outDir, { recursive: true });
    const text = ENTRY_TEXT.trim();
    const outPath = path.join(outDir, "entry.txt");
    fs.writeFileSync(outPath, text, "utf8");
    fs.chmodSync(outPath, 0o644);
    console.log(`wrote ${outPath} (${text.length} chars)`);
  } catch (err) {
    console.error("render error:", err);
    try {
      const outDir = process.env.MAKEFUN_OUTPUT_DIR || path.join(process.cwd(), "output");
      fs.mkdirSync(outDir, { recursive: true });
      const fallback = ENTRY_TEXT.trim().slice(0, 900);
      fs.writeFileSync(path.join(outDir, "entry.txt"), fallback, "utf8");
    } catch {
      // best effort only; still exit 0 below
    }
  }
}

main();
