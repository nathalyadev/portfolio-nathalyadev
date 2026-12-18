"use server";

import { revalidatePath } from "next/cache";

import type { Project } from "@/data/projects";
import {
  applyDraftToProject,
  createProjectFromDraft,
  type ProjectQuickDraft,
} from "@/lib/project-from-draft";
import { assertLocalDevServerAction } from "@/lib/local-dev";
import {
  deleteLocalProject,
  saveLocalProject,
} from "@/lib/projects-local-store";

import { buildLocalProjectsCatalog, type LocalCatalogEntry } from "./catalog";
import { revalidateProjectViews } from "@/app/api/local/projects/shared";

export async function loadLocalProjectsCatalog(): Promise<LocalCatalogEntry[]> {
  assertLocalDevServerAction();
  return buildLocalProjectsCatalog();
}

export async function saveLocalProjectAction(payload: {
  draft: ProjectQuickDraft;
  base?: Project;
  previousId?: string;
}) {
  assertLocalDevServerAction();

  const project = payload.base
    ? applyDraftToProject(payload.base, payload.draft)
    : createProjectFromDraft(payload.draft);

  await saveLocalProject(project, payload.previousId);
  revalidateProjectViews();
  revalidatePath("/local/projetos");

  return { project };
}

export async function deleteLocalProjectAction(id: string) {
  assertLocalDevServerAction();
  const projects = await deleteLocalProject(id);
  revalidateProjectViews();
  revalidatePath("/local/projetos");
  return { projects };
}