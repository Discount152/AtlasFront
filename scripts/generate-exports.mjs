/**
 * Generates the package `exports` map in package.json from the framework's
 * public source surface (components, features, lib) plus the global stylesheet.
 *
 * Why explicit per-file entries instead of a `"./*": "./src/*"` wildcard:
 * consumers import this package's raw TypeScript source (via transpilePackages).
 * A bare wildcard isn't extension-substituted by TypeScript, and an array
 * fallback (`["./src/*.ts", "./src/*.tsx"]`) isn't resolved by Turbopack/Node.
 * Only exact file targets satisfy TS, Turbopack, and Node (Vitest) together.
 *
 * Run after adding/removing/renaming files in the public surface:
 *   pnpm generate-exports
 */
import { readdirSync, statSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const srcDir = join(root, "src");

/** Directories whose source files form the package's public API. */
const SURFACE = ["components", "features", "lib"];
const IGNORE =
  /\.d\.ts$|\.test\.[tj]sx?$|\.spec\.[tj]sx?$|[\\/]__tests__[\\/]/;

function walk(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, acc);
    else acc.push(full);
  }
  return acc;
}

const exportsMap = { "./styles/globals.css": "./src/styles/globals.css" };

for (const surface of SURFACE) {
  for (const file of walk(join(srcDir, surface))) {
    if (IGNORE.test(file) || !/\.(ts|tsx)$/.test(file)) continue;
    const relFromSrc = relative(srcDir, file).split(sep).join("/");
    const subpath = "./" + relFromSrc.replace(/\.(ts|tsx)$/, "");
    exportsMap[subpath] = "./src/" + relFromSrc;
  }
}

const sorted = Object.fromEntries(
  Object.keys(exportsMap)
    .sort()
    .map((k) => [k, exportsMap[k]]),
);

const pkgPath = join(root, "package.json");
const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
pkg.exports = sorted;
writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n");
console.log(`Generated ${Object.keys(sorted).length} export entries.`);
