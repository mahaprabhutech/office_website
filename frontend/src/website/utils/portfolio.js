import { fallbackProjects } from '@website/data/fallback';
import { isFulawalaProject, visibleProjects } from './projectVisibility';

export const priority = ['gaumitra', 'jeev-sathi'];

export function mergePortfolio(apiItems = []) {
  const map = new Map();

  fallbackProjects
    .filter((project) => !isFulawalaProject(project))
    .forEach((project) => map.set(project.slug, project));

  apiItems
    .filter((project) => !isFulawalaProject(project))
    .forEach((project) => {
      const fallback = map.get(project.slug) || {};
      map.set(project.slug, { ...fallback, ...project });
    });

  return visibleProjects([...map.values()]).sort((a, b) => {
    const ai = priority.indexOf(a.slug);
    const bi = priority.indexOf(b.slug);
    if (ai !== -1 || bi !== -1) {
      if (ai === -1) return 1;
      if (bi === -1) return -1;
      return ai - bi;
    }
    return Number(a.sort_order || 99) - Number(b.sort_order || 99);
  });
}
