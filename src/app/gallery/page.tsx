"use client";
import { useState } from "react";
import Image from "next/image";
import styles from "./gallery.module.css";

// Group images into sets of [big, small1, small2]
function chunkImages(images: string[]) {
  const chunks = [];
  for (let i = 0; i < images.length; i += 3) {
    chunks.push(images.slice(i, i + 3));
  }
  return chunks;
}

// Categorized image data
const categorizedImages: { [category: string]: string[] } = {
  Kitchens: [
    "/assets/pictures/kitchen.jpg",
    "/assets/pictures/kitchen2.jpeg",
    "/assets/pictures/kitchen3.jpeg",
  ],
  Livingrooms: [
    "/assets/pictures/living_room.jpg",
    "/assets/pictures/living_room2.jpg",
    "/assets/pictures/remodeling.jpg",
  ],
  Bathrooms: [
    "/assets/pictures/bathroom.jpg",
    "/assets/pictures/bathroom2.jpg",
    "/assets/pictures/bathroom3.jpeg",
    "/assets/pictures/bathroom4.jpeg",
    "/assets/pictures/bathroom5.jpeg",
  ],
  // Bedrooms: [
  //   "/assets/pictures/bedroom1.jpg",
  //   "/assets/pictures/bedroom2.jpg",
  //   "/assets/pictures/bedroom3.jpg",
  // ],
  // Outdoors: [
  //   "/assets/pictures/outdoor1.jpg",
  //   "/assets/pictures/outdoor2.jpg",
  //   "/assets/pictures/outdoor3.jpg",
  // ],
};

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className={styles.mainContainer}>
      <h1 className={styles.heading}>Our Work</h1>

      {Object.entries(categorizedImages).map(([category, images]) => {
        const chunks = chunkImages(images);

        return (
          <div className={styles.categoryBlock} key={category}>
            <h1 className={styles.categoryBlockTitle}>{category}</h1>
            <div className={styles.scrollRow}>
              {chunks.map((chunk, i) => (
                <div className={styles.imageSection} key={i}>
                  <Image
                    src={chunk[0]}
                    alt={`${category} ${i + 1}.1`}
                    className={styles.bigImage}
                    onClick={() => setSelectedImage(chunk[0])}
                    width={1200}
                    height={900}
                  />
                  <div className={styles.rightColumn}>
                    {chunk[1] && (
                      <Image
                        src={chunk[1]}
                        alt={`${category} ${i + 1}.2`}
                        onClick={() => setSelectedImage(chunk[1])}
                        width={600}
                        height={450}
                      />
                    )}
                    {chunk[2] && (
                      <Image
                        src={chunk[2]}
                        alt={`${category} ${i + 1}.3`}
                        onClick={() => setSelectedImage(chunk[2])}
                        width={600}
                        height={450}
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {selectedImage && (
        <div className={styles.modal} onClick={() => setSelectedImage(null)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button
              className={styles.closeButton}
              aria-label="Close full-size view"
              onClick={() => setSelectedImage(null)}
            >
              ×
            </button>
            <Image
              src={selectedImage}
              alt="Full size preview"
              className={styles.modalImage}
              width={1600}
              height={1200}
              sizes="90vw"
              priority
            />
          </div>
        </div>
      )}
    </div>
  );
}
