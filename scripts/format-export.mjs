import { readFile, writeFile } from "node:fs/promises";
import prettier from "prettier";

const file = "tests/e2e/home.spec.ts";
const source = await readFile(file, "utf8");
const config = (await prettier.resolveConfig(file)) ?? {};
const formatted = await prettier.format(source, { ...config, filepath: file });
await writeFile(file, formatted);
process.stdout.write(`FORMATTED_FILE:${file}:${Buffer.from(formatted).toString("base64")}\\n`);
