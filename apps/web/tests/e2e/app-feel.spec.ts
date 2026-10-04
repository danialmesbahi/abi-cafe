import { expect, test } from "@playwright/test";

/**
 * Abi behaves like an app: a long press or a drag picks nothing up (no text selection, no
 * dragging pictures or links out, no long-press menu on touch), while form fields still type,
 * select and paste.
 */
test("nothing is picked up by a long press or a drag; form fields still select", async ({
  page,
}) => {
  await page.goto("/menu", { waitUntil: "networkidle" });
  const check = () =>
    page.evaluate(() => {
      const html = getComputedStyle(document.documentElement).userSelect;
      const img = document.querySelector("main img")!;
      const drag = new DragEvent("dragstart", {
        bubbles: true,
        cancelable: true,
      });
      img.dispatchEvent(drag);
      document.dispatchEvent(
        new PointerEvent("pointerdown", {
          pointerType: "touch",
          bubbles: true,
        }),
      );
      const menu = new MouseEvent("contextmenu", {
        bubbles: true,
        cancelable: true,
      });
      img.dispatchEvent(menu);
      const field = document.querySelector("input");
      return {
        html,
        dragBlocked: drag.defaultPrevented,
        menuBlocked: menu.defaultPrevented,
        field: field ? getComputedStyle(field).userSelect : "text",
      };
    });
  // the app's listeners are on once the page has hydrated
  await expect
    .poll(check)
    .toEqual({
      html: "none",
      dragBlocked: true,
      menuBlocked: true,
      field: "text",
    });
});
