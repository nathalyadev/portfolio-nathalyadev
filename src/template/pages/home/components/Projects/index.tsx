import { cn } from "cn";

import { Container } from "@/components/Container";
import { Button } from "@/components/layout/Button";
import { SectionLabel } from "@/components/layout/SectionLabel";
import { getAllProjects } from "@/lib/projects-local-store";

import { ProjectCard } from "./ProjectCard";

export async function ProjectsComponent() {
  const projects = await getAllProjects();

  return (
    <section
      id="projetos"
      aria-labelledby="projetos-heading"
      className="bg-cream py-16 sm:py-20 lg:py-24"
    >
      <Container className="flex flex-col items-start gap-10">
        <div
          className={cn(
            "flex w-full flex-wrap items-center justify-between gap-3",
          )}
        >
          <div data-motion="fade-up">
            <SectionLabel>Projetos</SectionLabel>
          </div>

          <div data-motion="fade-up">
            <Button href="/projetos" variant="outline" showArrow>
              Ver todos os projetos
            </Button>
          </div>
        </div>

        <section className="flex gap-12 flex-wrap">
          <div
            className="w-full flex-1 overflow-hidden"
            data-motion="text-reveal"
          >
            <h2
              id="projetos-heading"
              className="whitespace-nowrap font-dm-serif-display font-medium text-2xl leading-tight text-black sm:text-4xl lg:text-3xl"
            >
              Projetos selecionados
            </h2>
          </div>

          <div
            data-motion="stagger"
            className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-2"
          >
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      </Container>
    </section>
  );
}
