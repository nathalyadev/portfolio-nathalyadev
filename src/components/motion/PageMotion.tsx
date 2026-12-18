"use client";

import { usePathname } from "next/navigation";

import { useEffect } from "react";

import { ensureGsapPlugins, ScrollTrigger } from "@/lib/motion/gsapConfig";
import { initPageScrollMotion } from "@/lib/motion/initPageScrollMotion";

export function PageMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/") return;

    ensureGsapPlugins();

    const main = document.querySelector("main");
    if (!main) return;

    const cleanup = initPageScrollMotion(main);

    const refresh = () => {
      ScrollTrigger.refresh();
    };

    const refreshId = window.setTimeout(refresh, 120);
    window.addEventListener("load", refresh);

    return () => {
      window.clearTimeout(refreshId);
      window.removeEventListener("load", refresh);
      cleanup();
    };
  }, [pathname]);

  return null;
}