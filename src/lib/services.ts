// The services IBA Construction offers. Feeds the home page cards and the
// Services page sections, so both always list the same services.

export type Service = {
  // Anchor on the Services page, e.g. /services#remodeling
  id: string;
  title: string;
  // One-line summary for the home page card.
  summary: string;
  // Services page: italic line above the description, the description, and
  // the italic closing line.
  tagline: string;
  description: string;
  closing: string;
  image: { src: string; alt: string };
  homeImage: { src: string; alt: string };
};

export const services: Service[] = [
  {
    id: "new-construction",
    title: "New Construction",
    summary: "Building your dream from the ground up.",
    tagline: "Build from the ground up with precision, integrity, and lasting quality.",
    description:
      "At IBA Construction, we specialize in building high-quality, custom homes from the ground up. Our new construction services include site preparation, planning, structural engineering, and complete project management. We work closely with clients to ensure every detail, from layout and materials to finishes and systems, is executed to perfection. Whether you're building a single-family home or a multi-unit development, our team delivers with professionalism, precision, and a passion for craftsmanship.",
    closing: "Start your dream home with a team you can trust.",
    image: {
      src: "/assets/pictures/construction.jpg",
      alt: "New construction",
    },
    homeImage: {
      src: "/assets/pictures/night-picture.jpg",
      alt: "New Construction",
    },
  },
  {
    id: "additions",
    title: "Additions",
    summary: "Expanding your space to meet your growing needs.",
    tagline: "Expand your space without compromising style or structure.",
    description:
      "Need more room to grow? Our additions services are designed to blend seamlessly with your existing home while enhancing its comfort and function. From outdoor areas, extra bedrooms, expanded kitchens to second-story builds, we manage everything—design, permits, and construction—with care and precision. We ensure the new space complements your home and adds long-term value.",
    closing: "Let’s make your home work harder for your lifestyle.",
    image: {
      src: "/assets/pictures/living_room2.jpg",
      alt: "Home addition",
    },
    homeImage: {
      src: "/assets/pictures/remodeling.jpg",
      alt: "Additions",
    },
  },
  {
    id: "remodeling",
    title: "Remodeling",
    summary: "Updating and refreshing your existing space.",
    tagline: "Reimagine your home with thoughtful upgrades and expert craftsmanship.",
    description:
      "Whether you're updating a single room or rethinking your entire layout, our remodeling services are tailored to bring fresh life to your space. We specialize in kitchens, bathrooms, living spaces, and full interior renovations—handling everything from design consultation to the final finishes. With an eye for detail and a commitment to minimal disruption, we transform outdated spaces into modern, functional environments.",
    closing: "Turn the house you have into the home you love.",
    image: {
      src: "/assets/pictures/kitchen.jpg",
      alt: "Remodeling",
    },
    homeImage: {
      src: "/assets/pictures/outdoor_remodeling.jpeg",
      alt: "Remodeling",
    },
  },
  {
    id: "water-damage-repairs",
    title: "Water Damage Repairs",
    summary: "Restoring your property after water damage.",
    tagline: "Restore your home safely, thoroughly, and with lasting results.",
    description:
      "Water damage can be sudden and stressful—but we're here to help. Our team responds quickly to assess the situation, remove compromised materials, dry the area, and fully restore the space. We handle everything from flooring and drywall replacement to mold remediation and structural repairs. With licensed professionals and proven processes, we ensure your home is clean, safe, and secure again.",
    closing: "Don't just repair damage—rebuild with confidence.",
    image: {
      src: "/assets/pictures/water-damage.jpg",
      alt: "Water damage repairs",
    },
    homeImage: {
      src: "/assets/pictures/water-damage.jpg",
      alt: "Water Damage Repairs",
    },
  },
];
