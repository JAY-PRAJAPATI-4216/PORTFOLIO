"use client";

import { useEffect } from "react";

/**
 * Client-side inspection deterrents:
 * disables context menu, DevTools/view-source keyboard shortcuts, and image dragging.
 */
export function ContentGuard() {
  useEffect(() => {
    const handleContextMenu = (event: MouseEvent) => {
      event.preventDefault();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toUpperCase();
      const hasModifier = event.ctrlKey || event.metaKey;

      // F12
      if (event.key === "F12") {
        event.preventDefault();
        return;
      }

      // Ctrl/Cmd + Shift + I / J / C / K (DevTools / Console / Element Picker)
      if (hasModifier && event.shiftKey && ["I", "J", "C", "K"].includes(key)) {
        event.preventDefault();
        return;
      }

      // macOS Cmd + Option + I / J / C / U
      if (event.metaKey && event.altKey && ["I", "J", "C", "U"].includes(key)) {
        event.preventDefault();
        return;
      }

      // Ctrl/Cmd + U (View Source) or Ctrl/Cmd + S (Save Page)
      if (hasModifier && (key === "U" || key === "S")) {
        event.preventDefault();
      }
    };

    const handleDragStart = (event: DragEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && target.tagName === "IMG") {
        event.preventDefault();
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("dragstart", handleDragStart);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("dragstart", handleDragStart);
    };
  }, []);

  return null;
}
