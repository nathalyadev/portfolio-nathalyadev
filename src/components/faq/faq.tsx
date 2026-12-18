import { cn } from "cn";

import { Container } from "@/components/Container";
import { Button } from "@/components/layout/Button";
import { FAQ_ITEMS } from "@/data/faq";

import { FaqList } from "./FaqList";


export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-cream py-16 sm:py-20 lg:py-24"
    >
      <Container className="overflow-hidden rounded-3xl flex flex-col gap-4 lg:grid lg:max-w-7xl lg:grid-cols-2 lg:rounded-none">
        <div
          className={cn(
            "flex-1 flex h-full flex-col justify-start",
            "border-b border-beige lg:border-b-0 lg:border-r",
          )}
        >
          <div
            className={cn(
              "flex justify-between items-center gap-3 items-left mb-4",
            )}
          >
            <span
              data-motion="fade-up"
              className="text-xs font-semibold tracking-[0.18em] text-petrol-blue uppercase"
            >
              FAQ
            </span>
          </div>
          <div className="flex flex-col">
            <div className="overflow-hidden" data-motion="text-reveal">
              <h2
                id="faq-heading"
                className="w-full whitespace-nowrap font-dm-serif-display font-medium text-2xl leading-tight text-black sm:text-4xl lg:text-3xl"
              >
                Perguntas Frequentes
              </h2>
            </div>
            <p
              data-motion="fade-up"
              className="mt-5 text-base leading-relaxed text-gray"
            >
              Algumas respostas rápidas para entender melhor o processo e o que
              esperar da parceria.
            </p>
          </div>
        </div>

        <FaqList items={FAQ_ITEMS} data-motion="stagger" />
      </Container>

      <Container className="mt-14 flex flex-col items-center gap-4 text-center">
        <div data-motion="fade-up" className="flex flex-col items-center gap-1">
          <p className="max-w-md text-sm text-petrol-blue font-semibold sm:text-lg">
            Ainda tem alguma dúvida?
          </p>
          <span className="text-base leading-relaxed text-gray">
            Conte-me sobre seu projeto.
          </span>
        </div>

        <div data-motion="fade-up">
          <Button href="/#contato" variant="outline" showArrow>
            Vamos começar
          </Button>
        </div>
      </Container>
    </section>
  );
}
