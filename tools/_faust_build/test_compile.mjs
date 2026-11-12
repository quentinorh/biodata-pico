import path from "path";
import fs from "fs";
import { fileURLToPath, pathToFileURL } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.join(__dirname, "node_modules", "@grame", "faustwasm");
const faust2wasmFiles = (await import(pathToFileURL(path.join(pkgRoot, "src", "faust2wasmFiles.js")).href)).default;

const dspPath = path.join(__dirname, "probe.dsp");
const outDir = path.join(__dirname, "out");
fs.writeFileSync(
  dspPath,
  `import("stdfaust.lib");
freq = hslider("freq", 440, 20, 2000, 0.01);
process = os.osc(freq) * 0.1;
`
);
fs.mkdirSync(outDir, { recursive: true });
const result = await faust2wasmFiles(dspPath, outDir, ["-ftz", "2"], false);
console.log("result keys", Object.keys(result || {}));
console.log("files", fs.readdirSync(outDir));
