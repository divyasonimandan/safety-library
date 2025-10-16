#!/usr/bin/env node
import { existsSync } from "node:fs";
import { readdir, stat } from "node:fs/promises";
import { spawn } from "node:child_process";
import path from "node:path";

async function hasHtmlFiles(directory) {
	if (!existsSync(directory)) {
		return false;
	}

	const entries = await readdir(directory, { withFileTypes: true });

	for (const entry of entries) {
		const entryPath = path.join(directory, entry.name);
		if (entry.isDirectory()) {
			if (await hasHtmlFiles(entryPath)) {
				return true;
			}
		} else if (entry.isFile() && entry.name.endsWith(".html")) {
			return true;
		}
	}

	return false;
}

const distDir = new URL("../dist", import.meta.url).pathname;

try {
	const htmlExists = await hasHtmlFiles(distDir);
	if (!htmlExists) {
		console.info(
			"Skipping Pagefind: no HTML output detected (likely server-only build)."
		);
		process.exit(0);
	}

	await new Promise((resolve, reject) => {
		const child = spawn("pagefind", ["--site", distDir], {
			stdio: "inherit",
			env: process.env,
		});

		child.on("exit", (code) => {
			if (code === 0) {
				resolve();
			} else {
				reject(new Error(`Pagefind exited with status ${code}`));
			}
		});

		child.on("error", (error) => {
			reject(error);
		});
	});
} catch (error) {
	console.error("Failed to run Pagefind:", error.message);
	process.exit(1);
}
