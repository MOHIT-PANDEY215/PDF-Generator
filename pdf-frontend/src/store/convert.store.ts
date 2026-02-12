import { create } from "zustand";
import type { ConvertRequest } from "@/schema/convert.schema";

export type InputType = "txt" | "md";

type ConvertState = {
  content: string;
  options: ConvertRequest["options"];
  previewHtml: string | null;
  setContent: (v: string) => void;
  setOption: <K extends keyof ConvertRequest["options"]>(
    key: K,
    value: ConvertRequest["options"][K],
  ) => void;
  setPreviewHtml: (html: string | null) => void;
  inputType: InputType;
  setInputType: (v: InputType) => void;
};

export const useConvertStore = create<ConvertState>((set) => ({
  content: "",
  options: {
    fontSize: 14,
    lineHeight: 1.6,
    pageSize: "A4",
    margin: "20px",
  },
  setContent: (v) => set({ content: v }),
  setOption: (key, value) =>
    set((state) => ({
      options: { ...state.options, [key]: value },
    })),
  previewHtml: null,
  setPreviewHtml: (html) => set({ previewHtml: html }),
  inputType: "txt",
  setInputType: (v) => set({ inputType: v }),
}));
