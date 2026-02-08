import { gsap } from "gsap";
import { ScrollTrigger, ScrollSmoother } from "gsap/all";

export function registerGSAP() {
  if (typeof window !== "undefined" && !gsap.core.globals().ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
  }
}

