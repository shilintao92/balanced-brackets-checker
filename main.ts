import { readFileSync, writeFileSync, readdirSync } from "fs";

const name = readdirSync("/input")[0];
const data = readFileSync("/input/" + name);
const stack: number[] = [];
const out: string[] = [];
let ok = true;
for (let i = 0; i < data.length; i++) {
  const c = data[i];
  if (c === 10) {
    out.push(ok && stack.length === 0 ? "true" : "false");
    stack.length = 0;
    ok = true;
  } else if (c === 40) stack.push(41);
  else if (c === 91) stack.push(93);
  else if (c === 123) stack.push(125);
  else if (c === 41 || c === 93 || c === 125) {
    if (stack.pop() !== c) ok = false;
  }
}
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), out.join("\n") + "\n");
