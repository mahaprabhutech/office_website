import { fallbackProjects } from '@website/data/fallback';
import { visibleProjects } from './projectVisibility';
export const mergePortfolio = (items) => visibleProjects(items ?? fallbackProjects);
