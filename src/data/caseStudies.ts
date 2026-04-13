import type { ReactNode, ComponentType } from 'react';
import gulfFleetVehicleWiki from '../caseStudies/gulfFleetVehicleWiki';

export interface CaseStudy {
  /** URL slug — used as /case-files/:slug */
  slug: string;
  /** Case file designation, e.g. CF-001 */
  id: string;
  /** Plain-text title (used in cards, meta tags) */
  title: string;
  /** Visual title with optional line break for the detail page */
  titleBreak: ReactNode;
  /** One-sentence byline shown on the list card and detail page */
  tagline: string;
  sector: string;
  scope: string;
  discipline: string;
  /** Status tag, e.g. VERIFIED / ARCHIVED / COMPLETE */
  status: string;
  /** Hash shown in the end-of-file line */
  documentHash: string;
  /** Detail body content */
  Content: ComponentType;
}

/**
 * Registry of all case studies. To add a new one:
 *   1. Create src/caseStudies/<slug>.tsx exporting a CaseStudy
 *   2. Import it here and add it to the array below
 */
export const caseStudies: CaseStudy[] = [
  gulfFleetVehicleWiki,
];

export function findCaseStudy(slug: string | undefined): CaseStudy | undefined {
  if (!slug) return undefined;
  return caseStudies.find((cs) => cs.slug === slug);
}
