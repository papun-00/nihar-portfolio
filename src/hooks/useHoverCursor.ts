"use client";

import { useEffect } from "react";

/**
 * Applies a pointer cursor to document.body while hovering interactive 3D meshes.
 */
export function useHoverCursor(hovered: boolean): void {
  useEffect(() => {
    if (!hovered) return;
    document.body.style.cursor = "pointer";
    return () => {
      document.body.style.cursor = "";
    };
  }, [hovered]);
}
