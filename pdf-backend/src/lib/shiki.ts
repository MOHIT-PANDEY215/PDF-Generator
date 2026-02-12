// lib/shiki.ts
import { getSingletonHighlighter } from "shiki";

export const shikiHighlighter = getSingletonHighlighter({
  themes: ["github-light", "github-dark"],
  langs: ["js", "ts", "tsx", "json", "bash", "css", "html", "md"],
});
