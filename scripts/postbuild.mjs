// On Windows, Next's static export writes prefetch files as "__next.page/__PAGE__.txt",
// but the browser requests "__next.page.__PAGE__.txt". Add the dotted copies.
import { copyFileSync, readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";
let n = 0;
const files = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(d, e.name)) : [join(d, e.name)]));
const walk = (dir) => {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory() || e.name === "_next" || e.name === "assets") continue;
    const p = join(dir, e.name);
    if (e.name.startsWith("__next.")) for (const f of files(p)) { copyFileSync(f, join(dir, relative(dir, f).split(sep).join("."))); n++; }
    else walk(p);
  }
};
walk("out");
if (n) console.log(`postbuild: added ${n} prefetch files`);
