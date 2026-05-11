import type { Metadata } from "next";
import { siteConfig } from "@/config/site.config";
import { defaultSeoConfig } from "@/config/seo.config";
import type { SeoMetadata } from "@/types/global.types";

function getMetadataBase(): URL {
  try {
    return new URL(siteConfig.url);
  } catch {
    return new URL("http://localhost:3000");
  }
}

/**
 * Composes Next.js metadata with a stable `metadataBase` for canonical and Open Graph URLs.
 */
export function buildPageMetadata(overrides: SeoMetadata = {}): Metadata {
  const metadataBase = getMetadataBase();
  const title = overrides.title ?? defaultSeoConfig.defaultTitle;
  const description =
    overrides.description ?? defaultSeoConfig.defaultDescription;

  const resolvedTitle =
    typeof title === "string" ? title : defaultSeoConfig.defaultTitle;
  const resolvedDescription =
    typeof description === "string"
      ? description
      : defaultSeoConfig.defaultDescription;

  return {
    metadataBase,
    title: {
      default: resolvedTitle,
      template: defaultSeoConfig.titleTemplate,
    },
    description: resolvedDescription,
    openGraph: {
      title: resolvedTitle,
      description: resolvedDescription,
      url: siteConfig.url,
      siteName: siteConfig.name,
      locale: defaultSeoConfig.locale,
      type: "website",
      ...overrides.openGraph,
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: resolvedDescription,
    },
  };
}

/** Default metadata for the root layout. */
export function buildRootMetadata(): Metadata {
  return buildPageMetadata({
    title: defaultSeoConfig.defaultTitle,
    description: defaultSeoConfig.defaultDescription,
  });
}
