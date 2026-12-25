import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const POSTS_DIR = path.join(process.cwd(), "content", "blog");
const POST_FILE = /^([a-z0-9]+(?:-[a-z0-9]+)*)\.(md|mdx)$/;

export type PostSummary = {
  slug: string;
  title: string;
  /** YYYY-MM-DD */
  date: string;
  summary: string;
};

export type Post = PostSummary & {
  draft: boolean;
  format: "md" | "mdx";
  body: string;
};

// Drafts show up while writing locally and on preview deployments, never on the
// live site.
const SHOW_DRAFTS =
  process.env.NODE_ENV === "development" || process.env.VERCEL_ENV === "preview";

// A mistake in a post stops the build with the file's name and the fix, so the
// live site keeps its last good version instead of losing the post silently.
function fail(file: string, problem: string): never {
  throw new Error(`content/blog/${file}: ${problem}`);
}

function readText(data: Record<string, unknown>, key: string, file: string): string {
  const value = data[key];
  if (typeof value !== "string" || !value.trim()) {
    fail(file, `add a "${key}" line between the --- lines at the top.`);
  }
  return value.trim();
}

function readDate(value: unknown, file: string): string {
  // YAML turns an unquoted 2026-01-31 into a Date and leaves a quoted one as text.
  const text = value instanceof Date && !isNaN(+value) ? value.toISOString().slice(0, 10) : value;
  if (typeof text === "string" && /^\d{4}-\d{2}-\d{2}$/.test(text)) {
    const parsed = new Date(`${text}T00:00:00Z`);
    if (!isNaN(+parsed) && parsed.toISOString().startsWith(text)) return text;
  }
  fail(file, `"date" must be a real date written like 2026-01-31.`);
}

function readPost(file: string): Post {
  const match = POST_FILE.exec(file);
  if (!match) {
    fail(file, "name the file with lowercase letters, numbers and hyphens, like my-first-post.md.");
  }
  const { data, content } = matter(fs.readFileSync(path.join(POSTS_DIR, file), "utf8"));
  if (data.draft !== undefined && typeof data.draft !== "boolean") {
    fail(file, `"draft" must be true or false, without quotes.`);
  }
  return {
    slug: match[1],
    format: match[2] as Post["format"],
    title: readText(data, "title", file),
    date: readDate(data.date, file),
    summary: readText(data, "summary", file),
    draft: data.draft === true,
    body: content,
  };
}

/** Every post visitors may see, newest first. */
export function getPosts(): Post[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  const posts = fs
    .readdirSync(POSTS_DIR)
    .filter((file) => /\.mdx?$/i.test(file))
    .map(readPost);

  const seen = new Set<string>();
  for (const { slug } of posts) {
    if (seen.has(slug)) fail(`${slug}.mdx`, `there is also a ${slug}.md. Rename one of them.`);
    seen.add(slug);
  }

  return posts
    .filter((post) => SHOW_DRAFTS || !post.draft)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((post) => post.slug === slug);
}
