"use client";

import { Slider } from "@/components/ui/slider";
import { useConvertStore } from "@/store/convert.store";

export function PdfOptions() {
  const { options, setOption } = useConvertStore();

  return (
    <div className="space-y-6 pt-2">
      <div className="space-y-2">
        <label className="text-sm font-medium text-muted-foreground">
          Font Size
        </label>
        <Slider
          value={[options.fontSize]}
          min={10}
          max={24}
          step={1}
          onValueChange={(v) => setOption("fontSize", v[0])}
        />
        <p className="text-xs text-muted-foreground">
          {options.fontSize}px
        </p>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-muted-foreground">
          Line Height
        </label>
        <Slider
          value={[options.lineHeight]}
          min={1}
          max={2}
          step={0.1}
          onValueChange={(v) => setOption("lineHeight", v[0])}
        />
        <p className="text-xs text-muted-foreground">
          {options.lineHeight}
        </p>
      </div>
    </div>
  );
}
