import { About } from "@/components/about/about";
import { Contact } from "@/components/contact/contact";
import { Faq } from "@/components/faq/faq";
import { Hero } from "@/components/hero/hero";
import { Services } from "@/components/services/services";
import { Stats } from "@/components/stats/stats";

import { ProjectsComponent } from "./components/Projects";

export function HomePage() {
  return (
    <>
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
