import type { MotionConfig } from "./preferences";
import { scaleDuration } from "./preferences";
import { gsap, ScrollTrigger } from "./gsapConfig";

type FadeUpOptions = {
  trigger?: Element | string;
  start?: string;
  delay?: number;
  y?: number;
};

export function setFadeUpInitial(element: HTMLElement, y = 14) {
  gsap.set(element, { opacity: 0, y });
}

export function fadeUpOnScroll(
  element: HTMLElement,
  config: MotionConfig,
  options?: FadeUpOptions,
) {
  if (config.reducedMotion) return;

  const offset = options?.y ?? (config.tier === "minimal" ? 8 : 14);
  setFadeUpInitial(element, offset);

  gsap.to(element, {
    opacity: 1,
    y: 0,
    duration: scaleDuration(0.55, config),
    ease: "power2.out",
    delay: options?.delay ?? 0,
    scrollTrigger: {
      trigger: (options?.trigger ?? element) as Element,
      start: options?.start ?? "top 88%",
      once: true,
    },
  });
}

export function fadeUpTimeline(
  timeline: gsap.core.Timeline,
  element: HTMLElement,
  config: MotionConfig,
  position?: number | string,
  y = 14,
) {
  if (config.reducedMotion) {
    gsap.set(element, { clearProps: "all" });
    return;
  }

  setFadeUpInitial(element, config.tier === "minimal" ? 8 : y);
  timeline.to(
    element,
    {
      opacity: 1,
      y: 0,
      duration: scaleDuration(0.5, config),
      ease: "power2.out",
    },
    position,
  );
}