"use client";

import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import rehypeShiki from "@shikijs/rehype";
import { getSingletonHighlighter } from "shiki";

const highlighterPromise = getSingletonHighlighter({
  themes: ["github-light", "github-dark"],
  langs: ["js", "ts", "tsx", "json", "bash", "html", "css"],
});

type Props = {
  markdown: string;
  // theme: "light" | "dark";
};

export function MdPreview({ markdown }: Props) {
  return (
    <div className="prose dark:prose-invert max-w-none">
      <ReactMarkdown
        rehypePlugins={[
          rehypeRaw,
          rehypeSanitize,
        ]}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
