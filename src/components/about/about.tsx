import Image from "next/image";

import { Container } from "@/components/Container";
import { Button } from "@/components/layout/Button";
import { ABOUT_INFO } from "@/data/about";

import { SectionLabel } from "../layout/SectionLabel";
import { Title } from "../layout/Title";

import { AboutInfo } from "./AboutInfo";


export function About() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-heading"
      className="bg-cream py-16 sm:py-20 lg:py-24"
    >
      <Container className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-12">
        <Image
          src="/images/about/portrait.webp"
          alt="Retrato profissional de Nathálya Souza"
          width={880}
          height={854}
          className="h-full w-full"
          sizes="(max-width: 1024px) 100vw, 33vw"
          loading="eager"
        />

        <div>
          <SectionLabel>Sobre mim</SectionLabel>
          <Title id="sobre-heading" className="mt-4">
            Transformo ideias em experiências digitais.
          </Title>

          <p className="mt-5 text-base leading-relaxed text-gray">
            Sou desenvolvedora Front-end com 4 anos de experiência o
            desenvolvimento de aplicações web, atuando principalmente com React,
            Next.js e TypeScript.
          </p>
          <p className="mt-4 text-base leading-relaxed text-gray">
            Tenho experiência no desenvolvimento de e-commerces, sistemas
            administrativos e produtos digitais, com foco na construção de
            interfaces responsivas, experiência do usuário (UX), integração com
            APIs e otimização de performance, incluindo Core Web Vitals.
          </p>
          <p className="mt-4 text-base leading-relaxed text-gray">
            Busco desenvolver soluções que unam qualidade técnica, usabilidade e
            desempenho, sempre considerando as necessidades do negócio e a
            experiência de quem utiliza o produto.
          </p>

          <Button
            href="/sobre"
            variant="outline"
            showArrow
            className="mt-8"
          >
            Saiba mais sobre mim
          </Button>
        </div>

        <AboutInfo
          items={ABOUT_INFO}
          className="border-t border-beige pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
        />
      </Container>
    </section>
  );
}
