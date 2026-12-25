// Starts a draft post: npm run new-post "My first post"
import fs from "node:fs";
import path from "node:path";

const title = process.argv.slice(2).join(" ").trim();
const slug = title
  .normalize("NFKD")
  .replace(/[\u0300-\u036f'’]/g, "")
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");

if (!slug) {
  console.error('Give the post a title: npm run new-post "My first post"');
  process.exit(1);
}

const now = new Date();
const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
  .map((part) => String(part).padStart(2, "0"))
  .join("-");

const dir = path.join(process.cwd(), "content", "blog");
const existing = [".md", ".mdx"].map((ext) => path.join(dir, slug + ext)).find(fs.existsSync);
if (existing) {
  console.error(`${path.relative(process.cwd(), existing)} already exists.`);
  process.exit(1);
}

const file = path.join(dir, `${slug}.md`);
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(
  file,
  `---\ntitle: ${JSON.stringify(title)}\ndate: ${date}\nsummary: "One sentence that says what the reader will learn."\ndraft: true\n---\n\nStart writing here.\n`
);
console.log(`Created ${path.relative(process.cwd(), file)}. It stays a draft until you delete the "draft: true" line.`);
