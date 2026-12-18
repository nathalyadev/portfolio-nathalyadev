import type { MotionConfig } from "./preferences";
import { scaleDuration } from "./preferences";
import { gsap, ScrollTrigger } from "./gsapConfig";

type ImageRevealOptions = {
  trigger?: Element | string;
  start?: string;
  innerSelector?: string;
};

export function setImageRevealInitial(
  container: HTMLElement,
  config: MotionConfig,
  innerSelector?: string,
) {
  if (config.reducedMotion) return;

  if (config.useClipPath) {
    gsap.set(container, { clipPath: "inset(0 0 100% 0)" });
    return;
  }

  gsap.set(container, { opacity: 0, y: 18 });

  const inner = innerSelector
    ? container.querySelector<HTMLElement>(innerSelector)
    : container.querySelector<HTMLElement>("img");

  if (inner) {
    gsap.set(inner, { scale: 1.06 });
  }
}

export function imageRevealOnScroll(
  container: HTMLElement,
  config: MotionConfig,
  options?: ImageRevealOptions,
) {
  if (config.reducedMotion) return;

  setImageRevealInitial(container, config, options?.innerSelector);
  const inner = options?.innerSelector
    ? container.querySelector<HTMLElement>(options?.innerSelector)
    : container.querySelector<HTMLElement>("img");

  const duration = scaleDuration(0.85, config);

  if (config.useClipPath) {
    gsap.to(container, {
      clipPath: "inset(0 0 0% 0)",
      duration,
      ease: "power3.out",
      scrollTrigger: {
        trigger: (options?.trigger ?? container) as Element,
        start: options?.start ?? "top 85%",
        once: true,
      },
    });

    if (inner) {
      gsap.to(inner, {
        scale: 1,
        duration: duration + 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: (options?.trigger ?? container) as Element,
          start: options?.start ?? "top 85%",
          once: true,
        },
      });
    }

    return;
  }

  gsap.to(container, {
    opacity: 1,
    y: 0,
    duration: scaleDuration(0.6, config),
    ease: "power2.out",
    scrollTrigger: {
      trigger: (options?.trigger ?? container) as Element,
      start: options?.start ?? "top 88%",
      once: true,
    },
  });
}