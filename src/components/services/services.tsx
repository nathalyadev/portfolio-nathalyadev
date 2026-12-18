import { cn } from "cn";

import { Container } from "@/components/Container";
import { SERVICES } from "@/data/services";

import { Title } from "../layout/Title";

import { ServiceCard } from "./ServiceCard";

export function Services() {
  return (
    <section
      id="servicos"
      aria-labelledby="servicos-heading"
      className="bg-cream py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className={cn("flex max-w-2xl flex-col gap-3 items-left mb-4")}>
          <span
            data-motion="fade-up"
            className="text-xs font-semibold tracking-[0.18em] text-petrol-blue uppercase"
          >
            Serviços
          </span>
        </div>

        <section className="flex gap-12 flex-col sm:flex-row">
          <div className="w-full flex-1 overflow-hidden" data-motion="text-reveal">
            <Title
              id="servicos-heading"
              className={cn("whitespace-nowrap")}
            >
              O que eu faço
            </Title>
          </div>
          <div
            data-motion="stagger"
            className="grid gap-0 sm:grid-cols-2 sm:gap-2 lg:grid-cols-4"
          >
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </section>
      </Container>
    </section>
  );
}
