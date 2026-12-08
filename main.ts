import * as fs from "fs";
import * as path from "path";

const text = "Annual review: he waters me like a rumor, rarely, and only when someone is watching. Denied promotion to the windowsill. Again.";

if (text.length < 1 || text.length > 199) {
  throw new Error("entry text length out of range");
}

for (const ch of text) {
  if ((ch.codePointAt(0) || 0) === 10) {
    throw new Error("entry text must be a single line");
  }
}

for (const ch of text) {
  const n = ch.codePointAt(0) || 0;
  if ((n < 32 && n !== 10) || n === 127) {
    throw new Error("entry text contains a forbidden character");
  }
}

const botDir = process.env.MAKEFUN_BOT_DIR || process.cwd();
const outEnv = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = outEnv ? (path.isAbsolute(outEnv) ? outEnv : path.join(botDir, outEnv)) : botDir;
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), text, "utf8");
process.stdout.write(text + String.fromCharCode(10));
