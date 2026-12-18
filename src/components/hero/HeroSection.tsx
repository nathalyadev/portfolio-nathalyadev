"use client";

import Link from "next/link";
import { useRef } from "react";

import { HiArrowLongRight } from "react-icons/hi2";

import { cn } from "@/lib/utils";

import { Container } from "@/components/Container";

import { useHeroMotion } from "./hooks/useHeroMotion";

const NAME_CHARS = ["N", "A", "T", "H", "Á", "L", "Y", "A"] as const;

export function HeroSection() {
  const shellRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const messageRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  useHeroMotion({
    shellRef,
    nameRef,
    messageRef,
    ctaRef,
  });

  return (
    <Container
      as="section"
      id="inicio"
      aria-labelledby="hero-heading"
      className={cn(
        "relative flex flex-col justify-center bg-cream",
        "min-h-[calc(100dvh-4rem)] sm:min-h-[calc(100dvh-4.5rem)]",
        "pt-24 pb-20 sm:pt-32 sm:pb-24 lg:pt-40 lg:pb-28",
      )}
    >
      <div
        ref={shellRef}
        className="flex w-full flex-col items-center justify-center gap-10 sm:gap-14 lg:gap-16"
      >
        <h1 id="hero-heading" className="sr-only">
          Nathálya
        </h1>

        <div
          ref={nameRef}
          aria-hidden
          className={cn(
            "flex w-full max-w-6xl select-none",
            "font-manrope font-semibold leading-none tracking-[-0.035em] text-dark-surface",
            "text-[clamp(3rem,13vw,10rem)]",
          )}
        >
          {NAME_CHARS.map((char, index) => (
            <span
              key={`${char}-${index}`}
              className="flex-1 overflow-hidden text-center"
            >
                <span data-hero-char className="inline-block">
                {char}
              </span>
            </span>
          ))}
        </div>

        <div className="flex flex-col items-center gap-8 sm:gap-10">
          <p
            ref={messageRef}
            className={cn(
              "max-w-xl text-center font-dm-serif-display italic leading-snug text-black",
              "text-xl sm:text-2xl lg:text-[1.75rem]",
            )}
          >
            Desenvolvimento de produtos digitais de alta performance.
          </p>

          <Link
            ref={ctaRef}
            href="/#projetos"
            className={cn(
              "inline-flex items-center gap-2 text-sm font-medium tracking-wide text-petrol-blue",
              "transition-opacity duration-300 hover:opacity-70",
            )}
          >
            Explorar projetos
            <HiArrowLongRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    </Container>
  );
}