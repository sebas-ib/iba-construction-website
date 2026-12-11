"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Image, { getImageProps } from "next/image";
import type { GalleryCategory, GalleryPhoto } from "@/lib/gallery";
import styles from "./gallery.module.css";

// The only part of the gallery that runs in the browser. Selecting a photo
// opens it full size; from there you can step through that category with the
// arrow buttons, the arrow keys or by swiping, and close with Escape, the ×
// button or by clicking outside the photo.

type Position = { category: number; photo: number };

const MODAL_IMAGE = { width: 1600, height: 1200, sizes: "100vw" };

const NO_PHOTOS: GalleryPhoto[] = [];

type Open = (position: Position, opener: HTMLElement) => void;

const LightboxContext = createContext<Open>(() => {});

export function LightboxProvider({
  categories,
  children,
}: {
  categories: GalleryCategory[];
  children: React.ReactNode;
}) {
  const [position, setPosition] = useState<Position | null>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const photos = position ? categories[position.category].photos : NO_PHOTOS;
  const photo = position ? photos[position.photo] : null;
  const total = photos.length;

  // Remember which thumbnail opened the view (not just whatever had focus:
  // Safari doesn't focus buttons on click) so focus can go back to it.
  const open = useCallback<Open>((p, openerElement) => {
    opener.current = openerElement;
    setPosition(p);
  }, []);

  const close = useCallback(() => {
    setPosition(null);
    opener.current?.focus(); // back to the photo that was opened
  }, []);

  const step = useCallback(
    (delta: number) =>
      setPosition((p) =>
        p
          ? {
              ...p,
              photo:
                (p.photo + delta + categories[p.category].photos.length) %
                categories[p.category].photos.length,
            }
          : p,
      ),
    [categories],
  );

  const isOpen = position !== null;

  // Keyboard: Escape closes, arrows step, Tab stays inside the dialog.
  useEffect(() => {
    if (!isOpen) return;
    closeButton.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Tab" && dialog.current) {
        const buttons = [...dialog.current.querySelectorAll("button")];
        const i = buttons.indexOf(document.activeElement as HTMLButtonElement);
        const next = (i + (e.shiftKey ? -1 : 1) + buttons.length) % buttons.length;
        buttons[next]?.focus();
        e.preventDefault();
      }
    };
    window.addEventListener("keydown", onKey);
    // Stop the page behind from scrolling while the photo is open.
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [isOpen, close, step]);

  // Preload the photos either side so stepping through feels instant.
  useEffect(() => {
    if (!position || total < 2) return;
    for (const delta of [1, -1]) {
      const neighbour = photos[(position.photo + delta + total) % total];
      const { props } = getImageProps({ ...MODAL_IMAGE, src: neighbour.src, alt: "" });
      const img = new window.Image();
      img.sizes = props.sizes ?? "";
      img.srcset = props.srcSet ?? "";
      img.src = props.src;
    }
  }, [position, photos, total]);

  return (
    <LightboxContext.Provider value={open}>
      {children}
      {photo && position && (
        <div
          ref={dialog}
          className={styles.modal}
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={`${categories[position.category].name}, photo ${position.photo + 1} of ${total}`}
          onTouchStart={(e) => (touchStartX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          }}
        >
          <p className={styles.counter} aria-live="polite">
            {categories[position.category].name} · {position.photo + 1} / {total}
          </p>
          <button
            ref={closeButton}
            className={`${styles.modalButton} ${styles.closeButton}`}
            aria-label="Close full-size view"
            onClick={close}
          >
            ×
          </button>
          {total > 1 && (
            <>
              <button
                className={`${styles.modalButton} ${styles.prevButton}`}
                aria-label="Previous photo"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
              >
                ‹
              </button>
              <button
                className={`${styles.modalButton} ${styles.nextButton}`}
                aria-label="Next photo"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
              >
                ›
              </button>
            </>
          )}
          <figure
            className={styles.modalFigure}
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              key={photo.src}
              {...MODAL_IMAGE}
              src={photo.src}
              alt={photo.alt}
              className={styles.modalImage}
              priority
            />
            <figcaption className={styles.caption}>{photo.alt}</figcaption>
          </figure>
        </div>
      )}
    </LightboxContext.Provider>
  );
}

// A gallery thumbnail: a button that opens the photo full size.
export function LightboxPhoto({
  photo,
  categoryIndex,
  photoIndex,
  className,
  sizes,
}: {
  photo: GalleryPhoto;
  categoryIndex: number;
  photoIndex: number;
  className?: string;
  sizes: string;
}) {
  const open = useContext(LightboxContext);
  return (
    <button
      type="button"
      className={className}
      onClick={(e) =>
        open({ category: categoryIndex, photo: photoIndex }, e.currentTarget)
      }
    >
      <Image src={photo.src} alt={photo.alt} fill sizes={sizes} />
    </button>
  );
}
