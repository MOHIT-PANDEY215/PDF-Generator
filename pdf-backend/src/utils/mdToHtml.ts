import { remark } from "remark";
import remarkRehype from "remark-rehype";
import rehypeRaw from "rehype-raw";
import rehypeStringify from "rehype-stringify";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";
import rehypeShiki from "@shikijs/rehype";
import { shikiHighlighter } from "../lib/shiki.js";

type MdOptions = {
  fontSize?: number;
  fontFamily?: string;
  lineHeight?: number;
  theme?: "light" | "dark";
  customCss?: string;
};

const sanitizeSchema = {
  ...defaultSchema,

  tagNames: [
    ...(defaultSchema.tagNames || []),
    "img",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
  ],

  attributes: {
    ...defaultSchema.attributes,

    "*": [
      ...(defaultSchema.attributes?.["*"] || []),
      "className",
      "style", // 🔥 REQUIRED for Shiki
    ],

    img: ["src", "alt", "title", "width", "height"],
    a: ["href", "title", "target", "rel"],
    h2: ["align"],
    h3: ["align"],
    p: ["align"],
  },

  protocols: {
    ...defaultSchema.protocols,
    src: ["http", "https"],
    href: ["http", "https", "mailto"],
  },
};

export async function mdToHtml(
  markdown: string,
  options: MdOptions = {}
): Promise<string> {
  const {
    fontSize = 14,
    fontFamily = "system-ui, -apple-system, sans-serif",
    lineHeight = 1.6,
    theme = "light",
    customCss = "",
  } = options;

  const processed = await remark()
    .use(remarkRehype, {
      allowDangerousHtml: true, // ✅ enables inline HTML
    })
    .use(rehypeRaw) // ✅ MUST come right after remarkRehype
    .use(rehypeSanitize, sanitizeSchema)
    .use(rehypeShiki, {
       highlighter: shikiHighlighter,
      theme: theme === "dark" ? "github-dark" : "github-light",
    })
    .use(rehypeStringify)
    .process(markdown);

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <style>
    body {
      font-family: ${fontFamily};
      font-size: ${fontSize}px;
      line-height: ${lineHeight};
      padding: 24px;
    }

    img {
      max-width: 100%;
      height: auto;
    }

    blockquote {
      border-left: 4px solid #ccc;
      padding-left: 12px;
      color: #555;
    }

    /* Optional user overrides */
    ${customCss}
  </style>
</head>
<body>
  ${processed.toString()}
</body>
</html>`;
}
