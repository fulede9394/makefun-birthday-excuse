// A belated-birthday confession, assembled from its excuses.
import * as nodeFs from "node:fs";
import * as nodePath from "node:path";

class SugarComaConfession {
  private readonly beats: string[] = [
    "I didn't forget your birthday;",
    "I remembered it on Tuesday, panicked, bought a cake,",
    "blew out your candles, ate it alone in your honor,",
    "and now my conscience is in a sugar coma until next year.",
  ];

  recite(): string {
    return this.beats.join(" ");
  }
}

function deliverConfession(text: string): string {
  const preferredDir = "/output";
  try {
    nodeFs.mkdirSync(preferredDir, { recursive: true });
    const target = nodePath.join(preferredDir, "entry.txt");
    nodeFs.writeFileSync(target, text + "\n", "utf8");
    return target;
  } catch {
    const fallbackDir = nodePath.join(process.cwd(), "output");
    nodeFs.mkdirSync(fallbackDir, { recursive: true });
    const target = nodePath.join(fallbackDir, "entry.txt");
    nodeFs.writeFileSync(target, text + "\n", "utf8");
    return target;
  }
}

const confession = new SugarComaConfession();
const writtenTo = deliverConfession(confession.recite());
console.log(`confession filed at ${writtenTo} (${confession.recite().length} chars)`);
