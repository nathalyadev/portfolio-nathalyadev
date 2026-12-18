import type { MotionConfig } from "./preferences";
import { scaleDuration, scaleStagger } from "./preferences";
import { gsap, ScrollTrigger } from "./gsapConfig";

type StaggerRevealOptions = {
  trigger?: Element | string;
  start?: string;
  y?: number;
};

export function staggerRevealOnScroll(
  container: HTMLElement,
  config: MotionConfig,
  options?: StaggerRevealOptions,
) {
  if (config.reducedMotion) return;

  const items = container.querySelectorAll<HTMLElement>("[data-motion-child]");
  if (!items.length) return;

  const offset = options?.y ?? (config.tier === "minimal" ? 10 : 16);
  gsap.set(items, { opacity: 0, y: offset });

  gsap.to(items, {
    opacity: 1,
    y: 0,
    duration: scaleDuration(0.5, config),
    stagger: scaleStagger(0.1, config),
    ease: "power2.out",
    scrollTrigger: {
      trigger: (options?.trigger ?? container) as Element,
      start: options?.start ?? "top 82%",
      once: true,
    },
  });
}