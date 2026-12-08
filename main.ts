// One Packet, One Genius Upgrade — entry program.
//
// The entry is a single vivid sentence: the one upgrade is toasting the
// dry noodle brick itself in sesame oil before the broth ever touches it.
// That fried edge is what lifts a packet bowl toward a restaurant bowl.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_TEXT =
  "Toast the dry noodle brick in sesame oil until its edges blister gold, then flood it with broth so each strand tastes fried, nutty, and new.";

// The gate only accepts 1 to 180 characters of UTF-8 text, so refuse to
// write anything outside that range instead of shipping a dead entry.
if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 180) {
  throw new Error(`entry is ${ENTRY_TEXT.length} characters, outside 1-180`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY_TEXT, "utf8");
