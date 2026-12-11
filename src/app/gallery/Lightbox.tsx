"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Image, { type ImageProps } from "next/image";
import type { GalleryPhoto } from "@/lib/gallery";
import styles from "./gallery.module.css";

// The only part of the gallery that runs in the browser: clicking a photo
// opens it full size; Escape, the × button or clicking outside closes it.

const LightboxContext = createContext<(photo: GalleryPhoto) => void>(() => {});

export function LightboxProvider({ children }: { children: React.ReactNode }) {
  const [photo, setPhoto] = useState<GalleryPhoto | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const open = useCallback((p: GalleryPhoto) => {
    opener.current = document.activeElement as HTMLElement | null;
    setPhoto(p);
  }, []);

  const close = useCallback(() => {
    setPhoto(null);
    opener.current?.focus(); // return focus to the photo that was opened
  }, []);

  useEffect(() => {
    if (!photo) return;
    closeButton.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [photo, close]);

  return (
    <LightboxContext.Provider value={open}>
      {children}
      {photo && (
        <div
          className={styles.modal}
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={photo.alt}
        >
          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeButton}
              className={styles.closeButton}
              aria-label="Close full-size view"
              onClick={close}
            >
              ×
            </button>
            <Image
              src={photo.src}
              alt={photo.alt}
              className={styles.modalImage}
              width={1600}
              height={1200}
              sizes="90vw"
              priority
            />
          </div>
        </div>
      )}
    </LightboxContext.Provider>
  );
}

// A gallery photo that opens in the lightbox when clicked, or with Enter or
// Space when focused.
export function LightboxPhoto({
  photo,
  ...imageProps
}: { photo: GalleryPhoto } & Omit<ImageProps, "src" | "alt">) {
  const open = useContext(LightboxContext);
  return (
    <Image
      {...imageProps}
      src={photo.src}
      alt={photo.alt}
      role="button"
      tabIndex={0}
      onClick={() => open(photo)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open(photo);
        }
      }}
    />
  );
}
