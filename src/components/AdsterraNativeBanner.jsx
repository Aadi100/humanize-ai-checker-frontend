import { useEffect, useRef } from "react";
import { ADSTERRA_NATIVE } from "../config";

// Adsterra Native Banner, kept away from the editor and buttons and clearly labelled.
// The script is only added when the slot is about to scroll into view, so it never competes
// with the page's own loading (LCP) and costs nothing for visitors who don't scroll down.
export default function AdsterraNativeBanner() {
  const slotRef = useRef(null);
  const injected = useRef(false); // survives React StrictMode's double effect run

  useEffect(() => {
    if (!ADSTERRA_NATIVE || injected.current) return undefined;
    const slot = slotRef.current;
    if (!slot) return undefined;

    const inject = () => {
      if (injected.current) return;
      injected.current = true;
      const container = document.getElementById(ADSTERRA_NATIVE.containerId);
      if (!container || container.childElementCount > 0) return; // already filled
      // After client-side navigation the old script tag is still in the page but has already
      // run, so replace it: a fresh tag runs again and fills the new container.
      document.querySelectorAll(`script[data-adsterra-native]`).forEach((el) => el.remove());
      const script = document.createElement("script");
      script.async = true;
      script.src = ADSTERRA_NATIVE.src;
      script.setAttribute("data-cfasync", "false");
      script.setAttribute("data-adsterra-native", "");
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

  if (!ADSTERRA_NATIVE) return null;

  return (
    <aside aria-label="Advertisement" className="mx-auto my-6 w-full max-w-7xl">
      <p className="mb-1.5 text-center text-[11px] font-medium uppercase tracking-wider text-zinc-400">
        Advertisement
      </p>
      <div ref={slotRef} className="overflow-hidden rounded-lg border border-stone-200 bg-white p-2">
        <div id={ADSTERRA_NATIVE.containerId} />
      </div>
    </aside>
  );
}
