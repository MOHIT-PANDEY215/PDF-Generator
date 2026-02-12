"use client";

import { Card } from "@/components/ui/card";
import { useConvertStore } from "@/store/convert.store";

export function HtmlPreview() {
  const { previewHtml } = useConvertStore();

  return (
    <Card className="p-4 h-full">
      <h2 className="font-semibold text-lg mb-3">Preview</h2>

      {!previewHtml ? (
        <div className="h-[400px] flex items-center justify-center text-sm text-muted-foreground border rounded-md">
          Preview will appear here
        </div>
      ) : (
        <iframe
          className="w-full h-[500px] rounded-md border bg-white"
          srcDoc={previewHtml}
        />
      )}
    </Card>
  );
}
