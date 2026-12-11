// Business details used for page metadata, the sitemap and structured data.
// Keep these in sync with what the footer and contact page show.

function resolveSiteUrl(): string {
  // Set NEXT_PUBLIC_SITE_URL to the live domain, e.g. https://www.example.com
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  // Vercel sets this automatically for production deployments.
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export const site = {
  name: "IBA Construction",
  url: resolveSiteUrl(),
  description:
    "Licensed and insured general contractor in San Diego. New construction, home additions, kitchen and bathroom remodeling, and water damage repairs.",
  phone: "+1-858-527-8989",
  email: "ibaconstruction23@gmail.com",
  license: "1092544",
  city: "San Diego",
  region: "CA",
  country: "US",
  instagram: "https://www.instagram.com/construction.iba",
  logo: "/assets/icons/iba-logo-cropped.png",
  ogImage: "/og-image.jpg",
} as const;

// Public pages, used by the sitemap.
export const sitePages = [
  "/",
  "/about",
  "/services",
  "/gallery",
  "/contact",
  "/privacy-policy",
  "/terms",
] as const;
