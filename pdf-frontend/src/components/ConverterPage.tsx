"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import { TextEditor } from "@/components/TextEditor";
import { PdfOptions } from "@/components/PdfOptions";
import { HtmlPreview } from "@/components/HtmlPreview";

import { useConvertStore } from "@/store/convert.store";
import { ConvertRequestSchema } from "@/schema/convert.schema";
import {
  convertTxtToHtml,
  convertTxtToPdf,
  convertMdToHtml,
  convertMdToPdf,
} from "@/lib/api";
import { FormatSwitch } from "./FormatSwitch";
import { LivePreviewEffect } from "./LivePreviewEffect";

type Props = {
  defaultType: "txt" | "md";
  title: string;
  subtitle: string;
};

export function ConverterPage({ defaultType, title, subtitle }: Props) {
  const { content, options, inputType, setInputType, setPreviewHtml } =
    useConvertStore();

  const [previewLoading, setPreviewLoading] = useState(false);
  const [downloadLoading, setDownloadLoading] = useState(false);

  const initializedRef = useRef(false);

  if (!initializedRef.current) {
    setInputType(defaultType);
    initializedRef.current = true;
  }

  const payload = { inputType, content, options };

  const previewApi = inputType === "txt" ? convertTxtToHtml : convertMdToHtml;
  const pdfApi = inputType === "txt" ? convertTxtToPdf : convertMdToPdf;

  const handlePreview = async () => {
    setPreviewLoading(true);
    try {
      const parsed = ConvertRequestSchema.safeParse(payload);
      if (!parsed.success) return alert("Invalid input");

      const res = await previewApi(parsed.data);
      setPreviewHtml(res.html);
    } finally {
      setPreviewLoading(false);
    }
  };

  const handleDownload = async () => {
    setDownloadLoading(true);
    try {
      const parsed = ConvertRequestSchema.safeParse(payload);
      if (!parsed.success) return;

      const blob = await pdfApi(parsed.data);
      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = "output.pdf";
      a.click();

      URL.revokeObjectURL(url);
    } finally {
      setDownloadLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-muted p-6">
      <LivePreviewEffect />
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <header className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
          <p className="text-muted-foreground">{subtitle}</p>
        </header>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-h-[calc(100dvh-200px)]
">
          {/* Editor */}
          <Card className="p-4 space-y-4 h-full overflow-hidden">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-lg">Editor</h2>
              <FormatSwitch />
            </div>

            <TextEditor />
            <PdfOptions />
          </Card>

          {/* Preview */}
          <HtmlPreview />
        </div>

        {/* Action Bar */}
        <div className="sticky bottom-0 backdrop-blur border-t py-4 flex justify-end gap-3">
          {/* <Button
            variant="secondary"
            onClick={handlePreview}
            disabled={previewLoading}
          >
            {previewLoading ? "Generating preview..." : "Preview"}
          </Button> */}

          <Button size="lg" onClick={handleDownload} disabled={downloadLoading}>
            {downloadLoading ? "Preparing PDF..." : "Download PDF"}
          </Button>
        </div>
      </div>
    </main>
  );
}
