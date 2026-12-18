import type { MotionConfig } from "./preferences";
import { scaleDuration } from "./preferences";
import { gsap, ScrollTrigger } from "./gsapConfig";

type RevealOptions = {
  trigger?: Element | string;
  start?: string;
  delay?: number;
};

export function setTextRevealInitial(
  element: HTMLElement,
  config: MotionConfig,
) {
  if (config.reducedMotion) return;
  if (config.useClipPath) {
    gsap.set(element, { clipPath: "inset(100% 0 0 0)" });
    return;
  }
  gsap.set(element, { opacity: 0, y: 14 });
}

export function textRevealOnScroll(
  element: HTMLElement,
  config: MotionConfig,
  options?: RevealOptions,
) {
  if (config.reducedMotion) return;

  setTextRevealInitial(element, config);

  const duration = scaleDuration(0.75, config);
  const vars = config.useClipPath
    ? { clipPath: "inset(0% 0 0 0)", duration, ease: "power3.out" }
    : { opacity: 1, y: 0, duration, ease: "power3.out" };

  gsap.to(element, {
    ...vars,
    delay: options?.delay ?? 0,
    scrollTrigger: {
      trigger: (options?.trigger ?? element) as Element,
      start: options?.start ?? "top 84%",
      once: true,
    },
  });
}

export function textRevealTimeline(
  timeline: gsap.core.Timeline,
  element: HTMLElement,
  config: MotionConfig,
  position?: number | string,
) {
  if (config.reducedMotion) {
    gsap.set(element, { clearProps: "all" });
    return;
  }

  setTextRevealInitial(element, config);
  const duration = scaleDuration(0.72, config);

  if (config.useClipPath) {
    timeline.to(
      element,
      {
        clipPath: "inset(0% 0 0 0)",
        duration,
        ease: "power3.out",
      },
      position,
    );
    return;
  }

  timeline.to(
    element,
    {
      opacity: 1,
      y: 0,
      duration,
      ease: "power3.out",
    },
    position,
  );
}