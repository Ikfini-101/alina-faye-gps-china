import "@styles/lenis.css";

import Lenis from "lenis";

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if (!prefersReducedMotion) {
  new Lenis({
    autoRaf: true,
  });
}
