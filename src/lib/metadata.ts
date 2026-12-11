import type { Metadata } from "next";
import { site } from "./site";

const defaultImage = {
  url: site.ogImage,
  width: 1200,
  height: 630,
  alt: "Living room remodeled by IBA Construction",
};

// Builds a page's metadata. Next.js replaces (rather than merges) a parent's
// openGraph object when a page sets its own, so every page goes through here
// to keep the site name and preview image on link previews.
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      title: fullTitle,
      description,
      url: path,
      images: [defaultImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [defaultImage.url],
    },
  };
}
