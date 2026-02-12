import { z } from "zod";

/* ----------------------------------
   Shared PDF options
----------------------------------- */
export const PdfOptionsSchema = z.object({
  fontSize: z.number().min(10).max(24),
  lineHeight: z.number().min(1).max(2),
  pageSize: z.enum(["A4", "Letter"]),
  margin: z.string(), // e.g. "1in"
});

/* ----------------------------------
   TXT request
----------------------------------- */
export const TxtConvertSchema = z.object({
  inputType: z.literal("txt"),
  content: z.string().min(1, "Text content is required"),
  options: PdfOptionsSchema,
});

/* ----------------------------------
   MD request
----------------------------------- */
export const MdConvertSchema = z.object({
  inputType: z.literal("md"),
  content: z.string().min(1, "Markdown content is required"),
  options: PdfOptionsSchema,
});

/* ----------------------------------
   Unified request schema
----------------------------------- */
export const ConvertRequestSchema = z.discriminatedUnion("inputType", [
  TxtConvertSchema,
  MdConvertSchema,
]);

export type ConvertRequest = z.infer<typeof ConvertRequestSchema>;
