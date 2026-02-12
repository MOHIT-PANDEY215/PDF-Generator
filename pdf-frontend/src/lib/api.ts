import type { ConvertRequest } from "@/schema/convert.schema";

const BASE_URL = `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"}/convert`;

export async function convertTxtToHtml(payload: ConvertRequest,signal?: AbortSignal) {
  const res = await fetch(`${BASE_URL}/txt-to-html`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("HTML conversion failed");
  return res.json() as Promise<{ html: string }>;
}

export async function convertTxtToPdf(payload: ConvertRequest) {
  const res = await fetch(`${BASE_URL}/txt-to-pdf`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("PDF conversion failed");
  return res.blob();
}

export async function convertMdToHtml(payload: ConvertRequest,signal?: AbortSignal) {
  const res = await fetch(`${BASE_URL}/md-to-html`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal
  });

  if (!res.ok) throw new Error("HTML conversion failed");
  return res.json() as Promise<{ html: string }>;
}

export async function convertMdToPdf(payload: ConvertRequest) {
  const res = await fetch(`${BASE_URL}/md-to-pdf`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("PDF conversion failed");
  return res.blob();
}
