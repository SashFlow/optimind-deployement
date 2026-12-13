/**
 * Pre-encrypt OptiModel binaries into optimodel-assets/.enc/<fingerprint>/
 * so the first request does not pay AES-GCM on the 29MB FLAME template.
 *
 *   pnpm --filter @repo/web encrypt:optimodel
 */
import { createHash, createCipheriv, hkdfSync, randomBytes } from "node:crypto";
import { mkdir, readdir, readFile, stat, writeFile } from "node:fs/promises";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const MAGIC = Buffer.from("OMENC1", "ascii");
const IV_BYTES = 12;
const SALT = "optimind-optimodel-assets-v1";
const CLEAR = new Set(["index.json", "model_info.json"]);

const root = join(
	fileURLToPath(new URL("..", import.meta.url)),
	"optimodel-assets",
);

function secret() {
	return (
		process.env.OPTIMODEL_ASSET_SECRET?.trim() ||
		process.env.BETTER_AUTH_SECRET?.trim() ||
		"optimind-optimodel-asset-v1"
	);
}

function dek() {
	return Buffer.from(hkdfSync("sha256", secret(), SALT, "aes-gcm-256", 32));
}

function fingerprint() {
	return createHash("sha256").update(secret()).digest("hex").slice(0, 8);
}

function encrypt(plain) {
	const iv = randomBytes(IV_BYTES);
	const cipher = createCipheriv("aes-256-gcm", dek(), iv);
	const ciphertext = Buffer.concat([cipher.update(plain), cipher.final()]);
	return Buffer.concat([
		MAGIC,
		Buffer.from([1]),
		iv,
		ciphertext,
		cipher.getAuthTag(),
	]);
}

async function walk(dir, acc = []) {
	const entries = await readdir(dir, { withFileTypes: true });
	for (const entry of entries) {
		if (entry.name === ".enc") continue;
		const abs = join(dir, entry.name);
		if (entry.isDirectory()) await walk(abs, acc);
		else acc.push(abs);
	}
	return acc;
}

const files = await walk(root);
let n = 0;
for (const abs of files) {
	const rel = relative(root, abs).replaceAll("\\", "/");
	const base = rel.split("/").pop();
	if (CLEAR.has(base)) continue;
	const encPath = join(root, ".enc", fingerprint(), `${rel}.omenc`);
	const srcStat = await stat(abs);
	try {
		const encStat = await stat(encPath);
		if (encStat.mtimeMs >= srcStat.mtimeMs) continue;
	} catch {
		/* write */
	}
	const envelope = encrypt(await readFile(abs));
	await mkdir(dirname(encPath), { recursive: true });
	await writeFile(encPath, envelope);
	n += 1;
	console.log(`encrypted ${rel} (${envelope.length} bytes)`);
}
console.log(`encrypt-optimodel-assets: wrote ${n} envelopes`);
