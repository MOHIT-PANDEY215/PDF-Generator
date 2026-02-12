"use client";

import { useEffect, useRef } from "react";
import { useConvertStore } from "@/store/convert.store";
import { ConvertRequestSchema } from "@/schema/convert.schema";
import { convertTxtToHtml, convertMdToHtml } from "@/lib/api";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";

export function LivePreviewEffect() {
  const { content, options, inputType, setPreviewHtml } = useConvertStore();
  const debouncedContent = useDebouncedValue(content, 500);

  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!debouncedContent.trim()) {
      setPreviewHtml("");
      return;
    }

    abortRef.current?.abort();
    abortRef.current = new AbortController();

    const payload = {
      inputType,
      content: debouncedContent,
      options,
    };

    const parsed = ConvertRequestSchema.safeParse(payload);
    if (!parsed.success) return;

    const api = inputType === "txt" ? convertTxtToHtml : convertMdToHtml;

    api(parsed.data, abortRef.current.signal)
      .then((res) => setPreviewHtml(res.html))
      .catch((err) => {
        if (err.name !== "AbortError") console.error(err);
      });
  }, [debouncedContent, options, inputType, setPreviewHtml]);

  return null;
}
