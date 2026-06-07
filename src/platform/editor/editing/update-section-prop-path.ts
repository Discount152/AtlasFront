import type { PageSchema } from "@/platform/schema/page-schema";

/** Hero scaffold editable prop paths only — not a generic form engine. */
export type HeroEditablePropPath =
  | "props.eyebrow"
  | "props.title"
  | "props.description";

const heroPropKeyByPath: Record<HeroEditablePropPath, string> = {
  "props.eyebrow": "eyebrow",
  "props.title": "title",
  "props.description": "description",
};

/**
 * Immutable update for a single hero text prop on one section.
 * Does not mutate the input page or seed defaults.
 */
export function updateSectionPropPath(
  page: PageSchema,
  sectionId: string,
  propPath: HeroEditablePropPath,
  value: string,
): PageSchema {
  const propKey = heroPropKeyByPath[propPath];

  return {
    ...page,
    sections: page.sections.map((section) => {
      if (section.id !== sectionId) {
        return section;
      }
      return {
        ...section,
        props: {
          ...section.props,
          [propKey]: value,
        },
      };
    }),
  };
}
