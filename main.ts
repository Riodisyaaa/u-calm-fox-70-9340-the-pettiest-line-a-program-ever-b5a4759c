import { mkdirSync, writeFileSync } from "node:fs";

// One line about a small, timed betrayal by a photo app: it resurfaces
// deleted pictures of an ex, cheerfully scored, on the anniversary.
const line =
  "On our anniversary, my photo app sent 'Good Times': my ex, ukulele music, and 47 photos I was sure I'd deleted.";

// Gate guard: the entry must be a single line of 1 to 140 characters.
if (line.length < 1 || line.length > 140 || line.includes("\n")) {
  throw new Error(`entry line out of bounds: ${line.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
