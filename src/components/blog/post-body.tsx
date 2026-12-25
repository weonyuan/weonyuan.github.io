import * as runtime from "react/jsx-runtime";
import { evaluate } from "@mdx-js/mdx";
import remarkGfm from "remark-gfm";
import type { Post } from "@/lib/blog";
import { mdxComponents } from "./mdx-components";

export async function PostBody({ post }: { post: Post }) {
  const { default: Content } = await evaluate(post.body, {
    ...runtime,
    format: post.format,
    remarkPlugins: [remarkGfm],
  });
  return <Content components={mdxComponents} />;
}
