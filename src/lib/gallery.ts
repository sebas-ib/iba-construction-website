// Gallery photos, grouped by room. The first photo in each category is shown
// large. The alt text describes what's in the photo for screen readers and
// search engines, and doubles as the caption in the full-size view.

export type GalleryPhoto = { src: string; alt: string };

export type GalleryCategory = {
  // Used for the page anchor, e.g. /gallery#kitchens
  id: string;
  name: string;
  photos: GalleryPhoto[];
};

export const galleryCategories: GalleryCategory[] = [
  {
    id: "kitchens",
    name: "Kitchens",
    photos: [
      {
        src: "/assets/pictures/kitchen.jpg",
        alt: "Remodeled L-shaped kitchen with white shaker cabinets, gray countertops, stainless steel appliances and wood-look flooring",
      },
      {
        src: "/assets/pictures/kitchen2.jpeg",
        alt: "Renovated kitchen with white cabinets, white subway tile backsplash, gas range and new dishwasher",
      },
      {
        src: "/assets/pictures/kitchen3.jpeg",
        alt: "Close-up of a remodeled kitchen with a stainless steel French-door refrigerator, gas range and over-the-range microwave",
      },
    ],
  },
  {
    id: "living-rooms",
    name: "Living Rooms",
    photos: [
      {
        src: "/assets/pictures/living_room.jpg",
        alt: "Living room with exposed wood ceiling beams, brick fireplace and floor-to-ceiling windows overlooking the coast",
      },
      {
        src: "/assets/pictures/living_room2.jpg",
        alt: "Bright renovated living room with recessed lighting, fresh white walls and new flooring",
      },
      {
        src: "/assets/pictures/remodeling.jpg",
        alt: "IBA Construction crew painting and finishing a living room with ocean-view windows during a remodel",
      },
    ],
  },
  {
    id: "bathrooms",
    name: "Bathrooms",
    photos: [
      {
        src: "/assets/pictures/bathroom.jpg",
        alt: "Walk-in shower with wood-look wall tile, black fixtures, a lit recessed niche and blue penny-tile floor",
      },
      {
        src: "/assets/pictures/bathroom2.jpg",
        alt: "Bathroom with gray-veined marble tile, a frameless glass shower and a white vanity with a lighted mirror",
      },
      {
        src: "/assets/pictures/bathroom3.jpeg",
        alt: "Small renovated bathroom with a white vanity, arched black mirror, bathtub and wood-look floor",
      },
      {
        src: "/assets/pictures/bathroom4.jpeg",
        alt: "Remodeled bathroom with a white vanity, arched mirror and walk-in shower with pebble floor and black fixtures",
      },
      {
        src: "/assets/pictures/bathroom5.jpeg",
        alt: "Bathroom with a pebble-stone glass shower, vessel sink on a wood vanity, open shelving and a teak shower bench",
      },
    ],
  },
];
