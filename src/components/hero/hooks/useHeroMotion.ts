"use client";

import { useLayoutEffect } from "react";

import { ensureGsapPlugins, gsap } from "@/lib/motion/gsapConfig";
import {
  getMotionConfig,
  scaleDuration,
  scaleStagger,
} from "@/lib/motion/preferences";

type HeroMotionElements = {
  shellRef: React.RefObject<HTMLDivElement | null>;
  nameRef: React.RefObject<HTMLDivElement | null>;
  messageRef: React.RefObject<HTMLParagraphElement | null>;
  ctaRef: React.RefObject<HTMLAnchorElement | null>;
};

export function useHeroMotion({
  shellRef,
  nameRef,
  messageRef,
  ctaRef,
}: HeroMotionElements) {
  useLayoutEffect(() => {
    const shell = shellRef.current;
    const name = nameRef.current;
    const message = messageRef.current;
    const cta = ctaRef.current;

    if (!shell || !name || !message || !cta) return;

    ensureGsapPlugins();
    const config = getMotionConfig();

    if (config.reducedMotion) return;

    const chars = name.querySelectorAll<HTMLElement>("[data-hero-char]");
    const shiftY = config.tier === "minimal" ? 10 : 18;

    const ctx = gsap.context(() => {
      gsap.set(chars, { yPercent: 110 });
      gsap.set(message, { opacity: 0, y: shiftY });
      gsap.set(cta, { opacity: 0, y: shiftY * 0.7 });

      const timeline = gsap.timeline({ defaults: { ease: "expo.out" } });

      timeline
        .to(chars, {
          yPercent: 0,
          duration: scaleDuration(0.85, config),
          stagger: scaleStagger(0.05, config),
          ease: "expo.out",
        })
        .to(
          message,
          {
            opacity: 1,
            y: 0,
            duration: scaleDuration(0.55, config),
            ease: "power4.out",
          },
          0.55,
        )
        .to(
          cta,
          {
            opacity: 1,
            y: 0,
            duration: scaleDuration(0.45, config),
            ease: "power4.out",
          },
          0.72,
        );
    }, shell);

    return () => {
      ctx.revert();
    };
  }, [shellRef, nameRef, messageRef, ctaRef]);
}