// One-Star Reviews of Planet Earth
// Writes one single-line, one-star review of Planet Earth to /output/entry.txt.
// The complaint: the free trial ran 4.5 billion years, then the landlord
// started charging rent in sunlight and evicting whole species without notice.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "One star. The free trial ran 4.5 billion years, then the landlord started charging rent in sunlight and evicting whole species without notice.";

// One line only: the judge reads a single line, so no line break may hide
// inside the review itself.
const OUTPUT_PATH = "/output/entry.txt";
if (REVIEW.includes("\n") || REVIEW.includes("\r")) {
  throw new Error("Review must be a single line.");
}

// The sealed scorer accepts 1 to 159 characters; enforce the gate locally.
const MIN_CHARS = 1;
const MAX_CHARS = 159;
if (REVIEW.length < MIN_CHARS || REVIEW.length > MAX_CHARS) {
  throw new Error(
    `Review must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${REVIEW.length}.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, REVIEW + "\n", "utf8");
