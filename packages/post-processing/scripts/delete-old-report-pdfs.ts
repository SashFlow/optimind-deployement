/**
 * Delete the report PDFs that runs used to upload on every post-processing.
 * PDFs are now built on download at one fixed key, so these are obsolete.
 *
 * Lists what it would delete unless `--delete` is passed. Deletion cannot be
 * undone. Run from the repo root:
 *   pnpm --filter @repo/post-processing delete-old-pdfs [--delete]
 */
import { DeleteObjectCommand } from "@aws-sdk/client-s3";
import { config } from "@repo/config";
import { db } from "@repo/database";
import { getS3Client } from "@repo/storage";
import { reportableResult } from "../src/build-report";

async function main() {
	const apply = process.argv.includes("--delete");
	const files = await db.sessionFile.findMany({
		where: { name: "post-processing-report.pdf" },
		include: {
			session: { select: { metadata: true, endUserId: true } },
		},
	});

	// Sessions whose report cannot be rebuilt still download their old file.
	const obsolete = files.filter((file) =>
		reportableResult(
			(file.session.metadata as { postProcessing?: unknown } | null)
				?.postProcessing,
		),
	);

	console.log(
		`${obsolete.length} of ${files.length} stored report PDFs are obsolete.`,
	);
	for (const file of obsolete) {
		console.log(`${file.sessionId}\t${file.size}\t${file.url}`);
	}
	if (!apply) {
		console.log("Dry run. Pass --delete to remove them.");
		return;
	}

	const client = getS3Client();
	const bucket = config.storage.bucketNames.endUserFiles;
	for (const file of obsolete) {
		// Object first: if it fails, the row stays and a rerun retries it.
		await client.send(
			new DeleteObjectCommand({ Bucket: bucket, Key: file.url }),
		);
		await db.$transaction(async (tx) => {
			await tx.sessionFile.delete({ where: { id: file.id } });
			const endUser = file.session.endUserId
				? await tx.endUser.findUnique({
						where: { id: file.session.endUserId },
						select: { id: true, files: true },
					})
				: null;
			if (endUser) {
				await tx.endUser.update({
					where: { id: endUser.id },
					data: {
						files: endUser.files.filter((key) => key !== file.url),
					},
				});
			}
		});
	}
	console.log(`Deleted ${obsolete.length} files.`);
}

main()
	.then(() => process.exit(0))
	.catch((error) => {
		console.error(error);
		process.exit(1);
	});
