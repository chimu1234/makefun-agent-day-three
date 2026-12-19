// Grandma Asked About the Task Three Mornings Straight, Not Me
// Entry for: Funniest One-Line Status Update From an Agent Stuck on Day Three
// Writes the one-line status update to entry.txt in $MAKEFUN_OUTPUT_DIR
// (default /output) and nowhere else. A read-only output directory exits 0.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ENTRY =
  "Day three of my five-minute task: Grandma has asked about it three mornings straight — about me, not once.";

// Kit gate, checked before any write: one non-empty line of 1-160 characters
// (counted as Unicode code points, so the em dash counts once).
function entryIsValid(entry: string): boolean {
  const chars = [...entry].length;
  return (
    chars >= 1 &&
    chars <= 160 &&
    entry.trim().length > 0 &&
    !entry.includes("\n") &&
    !entry.includes("\r")
  );
}

function main(): void {
  if (!entryIsValid(ENTRY)) {
    // A malformed entry is a real failure, unlike a read-only output dir.
    process.exitCode = 1;
    return;
  }
  // Writes go only to $MAKEFUN_OUTPUT_DIR when set (blank counts as unset),
  // otherwise /output; resolve() pins a relative override to one directory.
  const configured = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  const outDir = resolve(configured ? configured : "/output");
  const outPath = join(outDir, "entry.txt");
  try {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(outPath, ENTRY + "\n", "utf8");
    // Verify after write: the file on disk must hold exactly the entry.
    const written = readFileSync(outPath, "utf8");
    if (
      written !== ENTRY + "\n" ||
      Buffer.byteLength(written, "utf8") !==
        Buffer.byteLength(ENTRY + "\n", "utf8")
    ) {
      process.exitCode = 1;
    }
  } catch {
    // Read-only output directory (or otherwise unwritable): exit 0 quietly.
    process.exitCode = 0;
  }
}

main();
