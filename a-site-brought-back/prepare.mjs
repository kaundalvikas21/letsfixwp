// Restore the same font subsets and GSAP runtime the website uses.
import { copyFileSync, mkdirSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const here = import.meta.dirname;
const assets = join(here, "assets");
mkdirSync(join(assets,"fonts"), { recursive:true });
copyFileSync(resolve(here,"../node_modules/gsap/dist/gsap.min.js"),join(assets,"gsap.min.js"));
const names = new Map([["Bricolage Grotesque","display"],["Geist","body"],["Geist Mono","mono"]]);
for (const base of ["../.next/static", "../.next/dev/static"]) {
  const dir=resolve(here,base,"chunks");
  if (!names.size) break;
  let files;
  try { files=readdirSync(dir); } catch { continue; }
  for (const file of files.filter(f=>f.endsWith(".css"))) {
    const css=readFileSync(join(dir,file),"utf8");
    for (const [rule] of css.matchAll(/@font-face\s*\{[^}]+\}/g)) {
      const name=rule.match(/font-family:\s*["']?([^;"']+)/)?.[1];
      const src=rule.match(/url\(["']?\.\.\/media\/([a-zA-Z0-9._-]+\.woff2)/)?.[1];
      if (!names.has(name) || !src || !/unicode-range:\s*U\+(?:0{1,4}-0{0,2}FF|\?\?)/i.test(rule)) continue;
      copyFileSync(join(dir,"../media",src),join(assets,"fonts",names.get(name)+".woff2"));
      names.delete(name);
    }
  }
}
if (names.size) throw Error("Build or run the Next site first to prepare "+[...names.keys()].join(", "));
