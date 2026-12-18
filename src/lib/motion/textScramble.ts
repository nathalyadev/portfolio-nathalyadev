import type { MotionConfig } from "./preferences";
import { scaleDuration } from "./preferences";
import { gsap } from "./gsapConfig";

const CHARSET = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789—·/+";

type ScrambleQueueItem = {
  from: string;
  to: string;
  start: number;
  end: number;
  char?: string;
};

function randomChar() {
  return CHARSET[Math.floor(Math.random() * CHARSET.length)];
}

function buildQueue(fromText: string, toText: string): ScrambleQueueItem[] {
  const length = Math.max(fromText.length, toText.length);
  const queue: ScrambleQueueItem[] = [];

  for (let i = 0; i < length; i += 1) {
    const from = fromText[i] ?? "";
    const to = toText[i] ?? "";
    const start = Math.floor(Math.random() * 18);
    const end = start + Math.floor(Math.random() * 28) + 18;
    queue.push({ from, to, start, end });
  }

  return queue;
}

export function textScramble(
  element: HTMLElement,
  targetText: string,
  config: MotionConfig,
  options?: {
    duration?: number;
    scrambleFrom?: string;
  },
) {
  const duration = scaleDuration(options?.duration ?? 1.05, config);
  if (config.reducedMotion || duration === 0) {
    element.textContent = targetText;
    return gsap.timeline();
  }

  const fromText = options?.scrambleFrom ?? targetText.replace(/[^\s]/g, "·");
  const queue = buildQueue(fromText, targetText);
  const state = { frame: 0 };
  const totalFrames = Math.round(duration * 55);

  return gsap.to(state, {
    frame: totalFrames,
    duration,
    ease: "none",
    onStart: () => {
      element.setAttribute("aria-hidden", "true");
    },
    onUpdate: () => {
      const frame = Math.round(state.frame);
      let output = "";
      let resolved = 0;

      for (let i = 0; i < queue.length; i += 1) {
        const item = queue[i];

        if (frame >= item.end) {
          resolved += 1;
          output += item.to;
        } else if (frame >= item.start) {
          if (item.to === " ") {
            output += " ";
          } else {
            if (!item.char || Math.random() < 0.32) {
              item.char = randomChar();
            }
            output += item.char;
          }
        } else {
          output += item.from;
        }
      }

      element.textContent = output;

      if (resolved === queue.length) {
        element.textContent = targetText;
      }
    },
    onComplete: () => {
      element.textContent = targetText;
      element.removeAttribute("aria-hidden");
    },
  });
}