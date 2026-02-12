"use client";

import { useConvertStore } from "@/store/convert.store";
import { cn } from "@/lib/utils";

const formats = [
  { label: "Markdown", value: "md", hint: "Markdown (.md)" },
  { label: "Text", value: "txt", hint: "Plain text (.txt)" },
] as const;

export function FormatSwitch() {
  const { inputType, setInputType, setPreviewHtml, setContent } =
    useConvertStore();

  const handleSwitch = (type: "txt" | "md") => {
    setInputType(type);
    setPreviewHtml(""); // reset preview
    setContent(""); // reset editor for clarity
  };

  return (
    <div className="flex items-center gap-2 rounded-lg bg-muted p-1 w-fit">
      {formats.map((f) => {
        const active = inputType === f.value;

        return (
          <button
            key={f.value}
            onClick={() => handleSwitch(f.value)}
            className={cn(
              "px-4 py-2 rounded-md text-sm font-medium transition",
              active
                ? "bg-background shadow text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {f.label}
          </button>
        );
      })}
    </div>
  );
}
