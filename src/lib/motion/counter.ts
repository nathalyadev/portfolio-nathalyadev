import type { MotionConfig } from "./preferences";
import { scaleDuration } from "./preferences";
import { gsap, ScrollTrigger } from "./gsapConfig";

function parseCounterValue(raw: string) {
  const match = raw.match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  return { value: Number(match[1]), suffix: match[2] ?? "" };
}

export function counterOnScroll(
  element: HTMLElement,
  config: MotionConfig,
  options?: { trigger?: Element; start?: string },
) {
  if (config.reducedMotion) return;

  const raw = element.dataset.counterValue ?? element.textContent?.trim() ?? "";
  const parsed = parseCounterValue(raw);
  if (!parsed) return;

  const suffix = element.dataset.counterSuffix ?? parsed.suffix;
  const state = { value: 0 };

  gsap.to(state, {
    value: parsed.value,
    duration: scaleDuration(1.1, config),
    ease: "power2.out",
    scrollTrigger: {
      trigger: options?.trigger ?? element,
      start: options?.start ?? "top 88%",
      once: true,
    },
    onUpdate: () => {
      const display =
        parsed.value % 1 === 0
          ? Math.round(state.value).toString()
          : state.value.toFixed(1);
      element.textContent = `${display}${suffix}`;
    },
    onComplete: () => {
      element.textContent = `${parsed.value}${suffix}`;
    },
  });
}