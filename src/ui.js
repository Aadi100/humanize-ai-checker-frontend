// Shared mobile-first control styles: >=40px touch targets and 14-16px text on phones,
// compact sizes from the `sm` breakpoint up. Inputs use 16px on phones so iOS Safari
// doesn't zoom the page when they're focused.

export const SEG_BTN =
  "min-h-10 rounded px-3 text-sm font-medium transition sm:min-h-0 sm:px-2.5 sm:py-1 sm:text-xs";

export const CHIP_BTN =
  "inline-flex min-h-10 items-center justify-center gap-1.5 rounded border border-stone-200 bg-[#FAF9F6] px-3 text-sm font-medium text-zinc-700 hover:bg-stone-100 sm:min-h-0 sm:px-2.5 sm:py-1 sm:text-xs";

export const ICON_BTN =
  "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded text-zinc-400 hover:bg-stone-100 hover:text-zinc-700 sm:h-auto sm:w-auto sm:p-1";

export const PRIMARY_BTN =
  "min-h-11 rounded-md bg-zinc-900 px-4 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50 sm:min-h-0 sm:px-3.5 sm:py-1.5 sm:text-xs";

export const SECONDARY_BTN =
  "min-h-11 rounded-md border border-stone-300 bg-white px-4 text-sm font-medium text-zinc-800 hover:bg-stone-50 disabled:opacity-50 sm:min-h-0 sm:px-3.5 sm:py-1.5 sm:text-xs";

/** On single-column (phone/tablet) layouts, bring a results panel into view after an action. */
export function revealOnSmallScreens(ref) {
  if (typeof window === "undefined" || !ref?.current) return;
  if (!window.matchMedia("(max-width: 1023px)").matches) return;
  // Wait a frame so the freshly rendered results have their final layout.
  requestAnimationFrame(() => ref.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
}
