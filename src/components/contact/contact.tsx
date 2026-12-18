import NextImage from "next/image";

import { cn } from "cn";

import { Container } from "@/components/Container";
import { Button } from "@/components/layout/Button";

import { SectionLabel } from "../layout/SectionLabel";
import { Title } from "../layout/Title";


export function Contact() {
  return (
    <section
      id="contato"
      aria-labelledby="contato-heading"
      className="bg-cream py-16 sm:py-20 lg:py-0"
    >
      <Container className="overflow-hidden rounded-3xl flex flex-col gap-8 lg:grid lg:max-w-7xl lg:grid-cols-2 lg:rounded-none">
        <div
          className={cn(
            "flex-1 flex h-full flex-col justify-start",
            "pr-4",
            "border-b border-beige lg:border-b-0 lg:border-r",
          )}
        >
          <div data-motion="fade-up">
            <SectionLabel>Contato</SectionLabel>
          </div>

          <div className="overflow-hidden" data-motion="text-reveal">
            <Title id="contato-heading">Vamos começar?</Title>
          </div>

          <p
            data-motion="fade-up"
            className="mt-5 text-base leading-relaxed text-gray"
          >
            Conte-me sobre seu projeto e vamos transformar sua ideia em uma
            experiência digital incrível.
          </p>
          <div data-motion="fade-up" className="mt-8 mb-4">
            <Button
              href="mailto:ns.contato21@gmail.com"
              variant="outline"
              showArrow
            >
              Solicitar orçamento
            </Button>
          </div>
        </div>

        <div
          data-motion="image-reveal"
          className="relative overflow-hidden"
        >
          <NextImage
            src="/images/contact/contact.webp"
            alt="Contact"
            width={880}
            height={481}
            className="h-full w-full"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </Container>
    </section>
  );
}
