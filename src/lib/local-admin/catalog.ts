import { PROJECTS } from "@/data/projects";
import { getAllProjects, getLocalProjects } from "@/lib/projects-local-store";

export type LocalCatalogEntry = {
  project: Awaited<ReturnType<typeof getAllProjects>>[number];
  inLocalFile: boolean;
  isSeed: boolean;
};

export async function buildLocalProjectsCatalog(): Promise<LocalCatalogEntry[]> {
  const [local, catalog] = await Promise.all([
    getLocalProjects(),
    getAllProjects(),
  ]);

  const localIds = new Set(local.map((project) => project.id));
  const seedIds = new Set(PROJECTS.map((project) => project.id));

  return catalog.map((project) => ({
    project,
    inLocalFile: localIds.has(project.id),
    isSeed: seedIds.has(project.id),
  }));
}