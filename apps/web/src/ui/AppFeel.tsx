"use client";

import { useEffect } from "react";

/** Form fields keep their own behaviour: typing, selecting, pasting. */
const FIELD =
  'input, textarea, select, [contenteditable]:not([contenteditable="false"])';

/**
 * Abi behaves like an app, not a document: nothing is picked up and dragged out (pictures,
 * links), and on a touch screen a long press opens no «save image / open link» menu (a mouse's
 * right click still does). Text selection and the iOS callout are off in global.css; form
 * fields are left alone. Mounted once per root layout (the site and the staff space).
 */
export function AppFeel() {
  useEffect(() => {
    let touch = false;
    const pointer = (e: PointerEvent) => {
      touch = e.pointerType !== "mouse";
    };
    const drag = (e: DragEvent) => {
      const el = e.target instanceof Element ? e.target : null;
      if (!el?.closest(FIELD) && !el?.closest('[draggable="true"]'))
        e.preventDefault();
    };
    const menu = (e: MouseEvent) => {
      const el = e.target instanceof Element ? e.target : null;
      if (touch && !el?.closest(FIELD)) e.preventDefault();
    };
    document.addEventListener("pointerdown", pointer, {
      capture: true,
      passive: true,
    });
    document.addEventListener("dragstart", drag, { capture: true });
    document.addEventListener("contextmenu", menu, { capture: true });
    return () => {
      document.removeEventListener("pointerdown", pointer, { capture: true });
      document.removeEventListener("dragstart", drag, { capture: true });
      document.removeEventListener("contextmenu", menu, { capture: true });
    };
  }, []);
  return null;
}
