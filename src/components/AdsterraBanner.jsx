import { useEffect, useRef } from "react";
import { ADSTERRA_BANNER } from "../config";

const WIDTH = 728;
const HEIGHT = 90;
const MIN_SCREEN = "(min-width: 768px)"; // a 728px banner doesn't fit on phones

// Adsterra 728x90 banner: the same two scripts as Adsterra's snippet (a global `atOptions`, then
// their script, which places the ad next to itself via document.currentScript), added only when
// the slot is about to scroll into view so the page above it loads at full speed.
export default function AdsterraBanner() {
  const slotRef = useRef(null);
  const injected = useRef(false); // survives React StrictMode's double effect run

  useEffect(() => {
    if (!ADSTERRA_BANNER || injected.current || !window.matchMedia(MIN_SCREEN).matches) return undefined;
    const slot = slotRef.current;
    if (!slot) return undefined;

    const inject = () => {
      if (injected.current || slot.childElementCount > 0) return;
      injected.current = true;
      window.atOptions = { key: ADSTERRA_BANNER.key, format: "iframe", height: HEIGHT, width: WIDTH, params: {} };
      const script = document.createElement("script");
      script.src = ADSTERRA_BANNER.src;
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
  }, []);

  if (!ADSTERRA_BANNER) return null;

  return (
    <aside aria-label="Advertisement" className="mx-auto my-6 hidden w-full max-w-7xl md:block">
      <p className="mb-1.5 text-center text-[11px] font-medium uppercase tracking-wider text-zinc-400">
        Advertisement
      </p>
      {/* Fixed size reserved up front, so the page never jumps when the ad arrives. */}
      <div ref={slotRef} className="mx-auto overflow-hidden" style={{ width: WIDTH, height: HEIGHT }} />
    </aside>
  );
}
