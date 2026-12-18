import { About } from "@/components/about/about";
import { Contact } from "@/components/contact/contact";
import { Faq } from "@/components/faq/faq";
import { Hero } from "@/components/hero/hero";
import { PageMotion } from "@/components/motion/PageMotion";
import { Services } from "@/components/services/services";
import { Stats } from "@/components/stats/stats";

import { ProjectsComponent } from "./components/Projects";

export function HomePage() {
  return (
    <>
      <PageMotion />
      <Hero />

      <Services />
      
      <ProjectsComponent />
      
      <About />
      
      <Contact />
      
      <Faq />
      
      <Stats />
    </>
  );
}
