import Image from "next/image";

import { cn } from "cn";

import { AboutPageTechStack } from "@/components/about/AboutPageTechStack";
import { Container } from "@/components/Container";
import { Button } from "@/components/layout/Button";
import { SectionLabelWithLine } from "@/components/layout/SectionLabel";
import { Title } from "@/components/layout/Title";
import { ABOUT_TECH_STACK, ABOUT_TIMELINE } from "@/data/about-page";

function AboutTimeline() {
  return (
    <div className="relative lg:pt-2">
      <span
        className="absolute top-2 bottom-2 left-1.25 w-px bg-beige"
        aria-hidden
      />
      <ol className="flex flex-col gap-10">
        {ABOUT_TIMELINE.map((item) => (
          <li key={item.id} className="relative pl-8">
            <div
              className={cn(
                "absolute top-2 left-0 size-3 rounded-full bg-petrol-blue ring-4 ring-white",
                "flex items-center justify-center",
              )}
              aria-hidden
            >
              <span className="bg-white size-1 rounded-full" />
            </div>

            <p className="text-[11px] font-semibold tracking-[0.14em] text-petrol-blue uppercase">
              {item.period}
            </p>
            {item.title ? (
              <p className="mt-1.5 text-[15px] font-semibold leading-snug text-black">
                {item.title}
              </p>
            ) : null}
            {item.description ? (
              <p className="mt-2 text-sm leading-relaxed text-gray">
                {item.description}
              </p>
            ) : null}
            {item.entries ? (
              <ul className="mt-2 flex flex-col gap-2">
                {item.entries.map((entry) => (
                  <li
                    key={entry}
                    className="text-sm font-medium leading-relaxed text-black"
                  >
                    {entry}
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function AboutPage() {
  return (
    <section
      aria-labelledby="sobre-page-heading"
      className="bg-cream py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1.25fr)_minmax(0,0.85fr)] lg:gap-10 xl:gap-12">
          <Image
            src="/images/about/portrait.webp"
            alt="Retrato profissional de Nathálya Souza"
            width={880}
            height={854}
            className="h-full w-full object-contain"
            sizes="(max-width: 1024px) 100vw, 33vw"
            priority
          />

          <div className="min-w-0">
            <SectionLabelWithLine>Sobre mim</SectionLabelWithLine>
            <h1
              id="sobre-page-heading"
              className="mt-4 font-dm-serif-display text-[clamp(1.875rem,4.5vw,2.75rem)] leading-[1.15] text-black"
            >
              Transformo ideias em experiências{" "}
              <em className="font-dm-serif-display italic">digitais</em>.
            </h1>

            <p className="mt-5 text-base leading-relaxed text-gray">
              Sou Nathálya Souza, desenvolvedora Fullstack apaixonada por
              tecnologia e pela criação de soluções digitais. Trabalho com
              React, Next.js e TypeScript, unindo desenvolvimento, design e
              usabilidade para transformar ideias em aplicações funcionais,
              intuitivas e com foco na experiência do usuário.
            </p>
          </div>

          <AboutPageTechStack items={ABOUT_TECH_STACK} />
        </div>

        <div
          id="trajetoria"
          className="mt-12 scroll-mt-24 rounded-3xl bg-white/85 p-8 sm:mt-14 sm:p-10 lg:mt-16 lg:p-12 xl:p-14"
        >
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14 xl:gap-20">
            <div className="min-w-0">
              <SectionLabelWithLine>
                Um pouco mais sobre mim —
              </SectionLabelWithLine>
              <Title
                id="trajetoria-heading"
                className="mt-4 text-[clamp(1.875rem,4vw,2.75rem)] font-normal sm:text-4xl lg:text-[2.75rem]"
              >
                Minha trajetória
              </Title>
              <p className="mt-5 text-base leading-relaxed text-gray">
                Minha jornada começou com a curiosidade e o interesse pela
                tecnologia. Sempre gostei de entender como as coisas funcionam e
                descobrir novas possibilidades por meio dela. Com o tempo,
                transformei essa curiosidade em profissão, me especializando no
                desenvolvimento de aplicações web, com foco em interfaces
                responsivas, acessíveis e performáticas, unindo tecnologia,
                design de UI e experiência do usuário.
              </p>
              <p className="mt-4 text-base leading-relaxed text-gray">
                Hoje, aplico essa bagagem em e-commerces de alta performance e
                em sistemas administrativos robustos, integrando APIs e cuidando
                dos detalhes que fazem a diferença no produto final.
              </p>
            </div>

            <AboutTimeline />
          </div>
        </div>
      </Container>
    </section>
  );
}
