"use client";

import { useEffect, useState, type ComponentType } from "react";
import { OPEN_COMMAND_EVENT } from "@/lib/open-command";

type Palette = ComponentType<{ open: boolean; onOpenChange: (open: boolean) => void }>;

/**
 * Listens for ⌘K and the search buttons, and downloads the palette (cmdk, the
 * search code) the first time it's opened instead of with every page.
 */
export function CommandPaletteLoader() {
  const [open, setOpen] = useState(false);
  const [Palette, setPalette] = useState<Palette | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    document.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_COMMAND_EVENT, onOpen);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_COMMAND_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (!open || Palette) return;
    import("@/components/command-palette").then(
      (m) => setPalette(() => m.CommandPalette),
      (error) => {
        // Close, so the next click tries again; StaleBuildGuard sees the error.
        setOpen(false);
        throw error;
      },
    );
  }, [open, Palette]);

  return Palette && <Palette open={open} onOpenChange={setOpen} />;
}
