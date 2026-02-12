"use client";

import { Moon, Sun, Laptop } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Theme, useThemeStore } from "@/store/theme.store";

const items: {
  value: Theme;
  label: string;
  icon: React.ReactNode;
}[] = [
  { value: "light", label: "Light", icon: <Sun size={16} /> },
  { value: "dark", label: "Dark", icon: <Moon size={16} /> },
  { value: "system", label: "System", icon: <Laptop size={16} /> },
];

export default function ThemeSwitcher() {
  const { theme, setTheme } = useThemeStore();

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Popover>
        <PopoverTrigger asChild>
          <Button
            size="icon"
            variant="outline"
            className="rounded-full shadow-lg"
          >
            {theme === "dark" ? (
              <Moon size={18} />
            ) : theme === "light" ? (
              <Sun size={18} />
            ) : (
              <Laptop size={18} />
            )}
          </Button>
        </PopoverTrigger>

        <PopoverContent
          align="end"
          className="w-40 p-1 rounded-xl"
        >
          {items.map((item) => (
            <Button
              key={item.value}
              variant={theme === item.value ? "secondary" : "ghost"}
              className="w-full justify-start gap-2"
              onClick={() => setTheme(item.value)}
            >
              {item.icon}
              {item.label}
            </Button>
          ))}
        </PopoverContent>
      </Popover>
    </div>
  );
}
