import * as esbuild from "esbuild";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const entry = join(root, "v1.src.js");
const outfile = join(root, "../../public/embed/v1.js");

await esbuild.build({
	entryPoints: [entry],
	outfile,
	bundle: false,
	minify: true,
	target: ["es2018"],
	legalComments: "none",
	logLevel: "info",
});

console.log(`Wrote minified embed script → ${outfile}`);
