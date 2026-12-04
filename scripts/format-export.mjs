import { readFile, writeFile } from "node:fs/promises";
import prettier from "prettier";

const files = [
  "src/app/app/[restaurantSlug]/[role]/page.tsx",
  "src/app/globals.css",
  "src/app/layout.tsx",
  "src/app/not-found.tsx",
  "src/app/page.tsx",
  "src/app/r/[restaurantSlug]/page.tsx",
  "src/components/shell/customer-shell.tsx",
  "src/components/shell/staff-shell.tsx",
  "src/components/ui/button.tsx",
  "src/components/ui/form-field.tsx",
  "src/components/ui/inline-alert.tsx",
  "src/components/ui/page-container.tsx",
  "src/components/ui/state-panel.tsx",
  "src/i18n/messages.ts",
  "tests/component/primitives.test.tsx",
];

for (const file of files) {
  const source = await readFile(file, "utf8");
  const config = (await prettier.resolveConfig(file)) ?? {};
  const formatted = await prettier.format(source, { ...config, filepath: file });
  await writeFile(file, formatted);
  process.stdout.write(`FORMATTED_FILE:${file}:${Buffer.from(formatted).toString("base64")}\\n`);
}
