import { pageMetadata } from "@/lib/metadata";

// The gallery page is a client component, so its metadata lives here.
export const metadata = pageMetadata({
  title: "Project Gallery: Kitchens, Bathrooms & Living Rooms",
  description:
    "Photos of kitchen, bathroom and living room remodels completed by IBA Construction in San Diego.",
  path: "/gallery",
});

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
