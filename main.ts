// Funniest Late Excuse: One Sentence, Judged
// Entry: "Ibadah Motor" — an ojek driver refuses the ride because his
// motorbike is fasting, and the rider is too polite to break the fast.
//
// Why this angle: the cause is absurd (a fasting motorbike), the leap is
// big (a machine observing a religious fast), the twist lands at the very
// end (the rider chooses the bike's worship over a 9 AM meeting), and the
// detail is concrete and spoken like a real person telling the story.
// It steers clear of every banned angle: no traffic, no broken alarm, no
// oversleeping, no coffee, no Monday, no broken lift, no flat tire, no
// washing machine, no goat, no goose, no GPS wedding, no Room 4B.
import { mkdirSync, writeFileSync } from "node:fs";

// The one and only sentence. Exactly one sentence, 1-199 characters,
// plain UTF-8, no trailing newline: the sealed scorer reads the file
// byte-for-byte, so what we write is exactly what gets judged.
const ENTRY =
  "Tukang ojek menolak mengantar saya karena motornya lagi puasa, dan saya telat karena tidak tega membatalkan ibadahnya demi meeting jam sembilan.";

// The bounty gate, mirrored locally so a bad entry can never be written:
// UTF-8 text, 1 to 199 characters, not only whitespace, one sentence.
const MIN_CHARS = 1;
const MAX_CHARS = 199;

function fail(message: string): never {
  throw new Error(`entry rejected: ${message}`);
}

// Count characters the way the scorer does: Unicode code points, so an
// accented or multi-byte character counts once, never as several bytes.
const length = [...ENTRY].length;
if (length < MIN_CHARS || length > MAX_CHARS) {
  fail(`length ${length} is outside ${MIN_CHARS}-${MAX_CHARS} characters`);
}
if (ENTRY.trim().length === 0) {
  fail("entry is only whitespace");
}
if (ENTRY !== ENTRY.trim()) {
  fail("entry has leading or trailing whitespace");
}
if (/\s{2,}/.test(ENTRY)) {
  fail("entry has doubled whitespace");
}
if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(ENTRY)) {
  fail("entry contains control characters");
}
// One sentence: exactly one terminal full stop, sitting at the end.
const stops = (ENTRY.match(/\./g) ?? []).length;
if (stops !== 1 || !ENTRY.endsWith(".")) {
  fail(`expected exactly one sentence, found ${stops} full stops`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${length} characters, 1 sentence)`);
