import { readFile, writeFile } from "node:fs/promises";
import prettier from "prettier";

const files = [
  "src/app/page.tsx",
  "src/components/shell/customer-shell.tsx",
  "src/components/shell/staff-shell.tsx",
];

for (const file of files) {
  const source = await readFile(file, "utf8");
  const config = (await prettier.resolveConfig(file)) ?? {};
  const formatted = await prettier.format(source, { ...config, filepath: file });
  await writeFile(file, formatted);
  process.stdout.write(`FORMATTED_FILE:${file}:${Buffer.from(formatted).toString("base64")}\\n`);
}
