/*
  Case studies, in the order they appear on the home page and in the
  "next case" cycle. To add a case: create a module next to this file,
  import it here and add it to `projects`. To hide one, remove it from the list.
*/
import { docsProject } from "./docs";
import { aiProject } from "./ai";
import { requestsProject } from "./requests";
import { projectsProject } from "./projects";

export const projects = [docsProject, aiProject, requestsProject, projectsProject];

export type Project = (typeof projects)[number];
export type ProjectSlug = Project["slug"];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** Projects that have their own case page. */
export const caseProjects = projects.filter((p) => !!p.page);

export function getNextProject(slug: string) {
  const i = caseProjects.findIndex((p) => p.slug === slug);
  return caseProjects[(i + 1) % caseProjects.length];
}
