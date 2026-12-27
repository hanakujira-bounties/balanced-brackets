// Balanced brackets checker: one true/false verdict per LF-separated line.
// Only ()[]{} count; every other byte is ignored. A stack of openers enforces
// proper nesting, so crossing kinds like ([)] are unbalanced. Byte scanning
// keeps Unicode, BOM and control characters from affecting the verdict.
const fs = require("fs");
const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const file = fs.readdirSync(inputDir)[0];
const data = fs.readFileSync(inputDir + "/" + file);
const out = [];
const stack = [];
let ok = true;
let started = false;
for (let i = 0; i < data.length; i++) {
  const c = data[i];
  if (c === 10) {
    out.push(ok && stack.length === 0 ? "true\n" : "false\n");
    stack.length = 0;
    ok = true;
    started = false;
    continue;
  }
  started = true;
  if (!ok) continue;
  if (c === 40 || c === 91 || c === 123) {
    stack.push(c);
  } else if (c === 41 || c === 93 || c === 125) {
    const want = c === 41 ? 40 : c === 93 ? 91 : 123;
    if (stack.length === 0 || stack.pop() !== want) ok = false;
  }
}
if (started) out.push(ok && stack.length === 0 ? "true\n" : "false\n");
fs.writeFileSync(outputDir + "/" + file.replace(/\.in$/, "") + ".out", out.join(""));
