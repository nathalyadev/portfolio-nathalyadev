import { counterOnScroll } from "./counter";
import { fadeUpOnScroll } from "./fadeUp";
import { ensureGsapPlugins, gsap } from "./gsapConfig";
import { imageRevealOnScroll } from "./imageReveal";
import { getMotionConfig } from "./preferences";
import { staggerRevealOnScroll } from "./staggerReveal";
import { textRevealOnScroll } from "./textReveal";

export function initPageScrollMotion(root: HTMLElement) {
  ensureGsapPlugins();
  const config = getMotionConfig();

  if (config.reducedMotion) {
    root
      .querySelectorAll<HTMLElement>(
        "[data-motion], [data-motion-child], [data-motion-counter]",
      )
      .forEach((el) => {
        gsap.set(el, { clearProps: "all" });
      });
    return () => {};
  }

  const ctx = gsap.context(() => {
    root.querySelectorAll<HTMLElement>('[data-motion="text-reveal"]').forEach(
      (element) => {
        textRevealOnScroll(element, config);
      },
    );

    root.querySelectorAll<HTMLElement>('[data-motion="fade-up"]').forEach(
      (element) => {
        fadeUpOnScroll(element, config);
      },
    );

    root.querySelectorAll<HTMLElement>('[data-motion="image-reveal"]').forEach(
      (element) => {
        imageRevealOnScroll(element, config);
      },
    );

    root.querySelectorAll<HTMLElement>('[data-motion="stagger"]').forEach(
      (element) => {
        staggerRevealOnScroll(element, config);
      },
    );

    root.querySelectorAll<HTMLElement>('[data-motion-counter]').forEach(
      (element) => {
        counterOnScroll(element, config);
      },
    );
  }, root);

  return () => {
    ctx.revert();
  };
}