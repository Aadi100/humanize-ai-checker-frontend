import { useEffect, useRef, useState } from "react";
import { ADSTERRA_BANNER, ADSTERRA_MOBILE_BANNER } from "../config";

const DESKTOP = { width: 728, height: 90 };
const MOBILE = { width: 320, height: 50 };

// Adsterra banner: the same two scripts as Adsterra's snippet (a global `atOptions`, then their
// script, which places the ad next to itself via document.currentScript), added only when the
// slot is about to scroll into view so the page above it loads at full speed.
//
// Size: screens narrower than 728px get the 320x50 unit when one is configured; otherwise the
// 728x90 ad is scaled down to fit the screen width. The space is reserved up front, so the page
// never jumps when the ad arrives.
function pickUnit(availableWidth) {
  if (availableWidth < DESKTOP.width && ADSTERRA_MOBILE_BANNER) return { ...ADSTERRA_MOBILE_BANNER, ...MOBILE };
  return ADSTERRA_BANNER ? { ...ADSTERRA_BANNER, ...DESKTOP } : null;
}

export default function AdsterraBanner() {
  const frameRef = useRef(null);
  const slotRef = useRef(null);
  const injected = useRef(false); // survives React StrictMode's double effect run
  const [unit, setUnit] = useState(null);
  const [scale, setScale] = useState(1);

  // Choose the unit once on the client (the prerendered HTML has no width to go by).
  useEffect(() => {
    const frame = frameRef.current;
    if (frame) setUnit(pickUnit(frame.clientWidth));
  }, []);

  // Keep the ad scaled to the available width (rotation, resized windows).
  useEffect(() => {
    const frame = frameRef.current;
    if (!unit || !frame) return undefined;
    const update = () => setScale(Math.min(1, frame.clientWidth / unit.width));
    update();
    if (!("ResizeObserver" in window)) return undefined;
    const observer = new ResizeObserver(update);
    observer.observe(frame);
    return () => observer.disconnect();
  }, [unit]);

  useEffect(() => {
    const slot = slotRef.current;
    if (!unit || !slot || injected.current) return undefined;

    const inject = () => {
      if (injected.current || slot.childElementCount > 0) return;
      injected.current = true;
      window.atOptions = { key: unit.key, format: "iframe", height: unit.height, width: unit.width, params: {} };
      const script = document.createElement("script");
      script.src = unit.src;
      script.setAttribute("data-cfasync", "false");
      slot.appendChild(script);
    };

    if (!("IntersectionObserver" in window)) {
      inject();
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          inject();
        }
      },
      { rootMargin: "400px 0px" }
    );
    observer.observe(slot);
    return () => observer.disconnect();
  }, [unit]);

  if (!ADSTERRA_BANNER && !ADSTERRA_MOBILE_BANNER) return null;

  const size = unit || DESKTOP;
  return (
    <aside aria-label="Advertisement" className="mx-auto my-6 w-full max-w-7xl">
      <p className="mb-1.5 text-center text-[11px] font-medium uppercase tracking-wider text-zinc-400">
        Advertisement
      </p>
      <div ref={frameRef} className="w-full">
        <div
          className="mx-auto overflow-hidden"
          style={{ width: size.width * scale, height: size.height * scale }}
        >
          <div
            ref={slotRef}
            style={{
              width: size.width,
              height: size.height,
              transform: scale < 1 ? `scale(${scale})` : undefined,
              transformOrigin: "top left",
            }}
          />
        </div>
      </div>
    </aside>
  );
}
