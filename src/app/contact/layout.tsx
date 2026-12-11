import { pageMetadata } from "@/lib/metadata";

// The contact page is a client component, so its metadata lives here.
export const metadata = pageMetadata({
  title: "Contact Us for a Quote",
  description:
    "Contact IBA Construction for a quote on new construction, additions, remodeling or water damage repairs in San Diego. Call (858) 527-8989 or send a message.",
  path: "/contact",
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
