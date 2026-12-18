export type MotionTier = "full" | "reduced" | "minimal";

export type MotionConfig = {
  reducedMotion: boolean;
  tier: MotionTier;
  useClipPath: boolean;
  durationScale: number;
  staggerScale: number;
};

function getViewportTier(): MotionTier {
  if (typeof window === "undefined") return "full";
  if (window.matchMedia("(max-width: 639px)").matches) return "minimal";
  if (window.matchMedia("(max-width: 1023px)").matches) return "reduced";
  return "full";
}

export function getMotionConfig(): MotionConfig {
  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion) {
    return {
      reducedMotion: true,
      tier: "minimal",
      useClipPath: false,
      durationScale: 0,
      staggerScale: 0,
    };
  }

  const tier = getViewportTier();

  return {
    reducedMotion: false,
    tier,
    useClipPath: tier !== "minimal",
    durationScale: tier === "full" ? 1 : tier === "reduced" ? 0.85 : 0.65,
    staggerScale: tier === "full" ? 1 : tier === "reduced" ? 0.75 : 0.5,
  };
}

export function scaleDuration(base: number, config: MotionConfig) {
  if (config.reducedMotion) return 0;
  return base * config.durationScale;
}

export function scaleStagger(base: number, config: MotionConfig) {
  if (config.reducedMotion) return 0;
  return base * config.staggerScale;
}