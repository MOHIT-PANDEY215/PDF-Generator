"use client";

import { Textarea } from "@/components/ui/textarea";
import { useConvertStore } from "@/store/convert.store";

export function TextEditor() {
  const { content, setContent, inputType } = useConvertStore();

  const placeholder =
    inputType === "md"
      ? `# Markdown supported ✨

## Example
- **Bold**
- *Italic*
- Headings
- Lists
`
      : "Start typing or paste your text here…";

  return (
    <Textarea
      value={content}
      onChange={(e) => setContent(e.target.value)}
      placeholder={placeholder}
      className="min-h-[260px] resize-none text-sm leading-relaxed font-mono overflow-y-auto max-h-[500px]"
    />
  );
}
