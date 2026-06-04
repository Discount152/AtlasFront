/**
 * Minimal page schema for platform rendering (Sprint 112+ scaffold).
 * Full Site → Region → Container model deferred — see visual-builder-architecture-planning.md.
 */

import type { SectionPresentation } from "@/platform/schema/section-presentation";

export type PageSectionSchema = {
  id: string;
  /** Registry key — e.g. `hero`, `page-hero`, `marketing-cta`. */
  type: string;
  /** Module-specific modifier — e.g. `stack` on `marketing-cta`. */
  variant?: string;
  /** Optional wrapper spacing/tone around rendered output. */
  presentation?: SectionPresentation;
  props: Record<string, unknown>;
};

export type PageSchema = {
  id: string;
  title: string;
  slug: string;
  sections: readonly PageSectionSchema[];
};

/** @see {@link SiteSchema} in `site-schema.ts` for multi-page site collections. */
export type { SiteSchema, SiteMetadata, SiteNavigationItem } from "@/platform/schema/site-schema";
