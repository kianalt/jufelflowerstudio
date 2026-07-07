"use client";

import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import styles from "./ImageSlot.module.css";

interface ImageSlotProps {
  id: string;
  placeholder: string;
  src?: string;
  srcs?: string[];
}

const ACCEPT = ["image/png", "image/jpeg", "image/webp", "image/avif", "image/heic", "image/heif"];
const HEIC_EXTENSION = /\.(heic|heif)$/i;
const storageKey = (id: string) => `bb-image-${id}`;

const isHeic = (file: File) =>
  ACCEPT.slice(-2).includes(file.type) || HEIC_EXTENSION.test(file.name);

const isAcceptable = (file: File) => ACCEPT.includes(file.type) || isHeic(file);

// Subscribe to localStorage changes for a given key.
function subscribe(key: string, callback: () => void) {
  const handler = (e: StorageEvent) => {
    if (e.key === key) callback();
  };
  window.addEventListener("storage", handler);
  return () => window.removeEventListener("storage", handler);
}

function useStoredImage(id: string): [string | null, (value: string | null) => void] {
  const key = storageKey(id);

  const getSnapshot = useCallback(() => {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }, [key]);

  // Server (and client's first paint, before hydration) sees null —
  // matches what SSR rendered, so no hydration mismatch.
  const getServerSnapshot = () => null;

  const subscribeToKey = useCallback((cb: () => void) => subscribe(key, cb), [key]);

  const stored = useSyncExternalStore(subscribeToKey, getSnapshot, getServerSnapshot);

  const setStored = useCallback(
    (value: string | null) => {
      try {
        if (value === null) {
          window.localStorage.removeItem(key);
        } else {
          window.localStorage.setItem(key, value);
        }
      } catch {}
      // storage events don't fire in the same tab that wrote them,
      // so force a manual notify via a dummy dispatch.
      window.dispatchEvent(new StorageEvent("storage", { key, newValue: value }));
    },
    [key]
  );

  return [stored, setStored];
}

export default function ImageSlot({ id, placeholder, src, srcs }: ImageSlotProps) {
  const [url, setUrl] = useStoredImage(id);
  const [over, setOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const galleryImages = srcs && srcs.length > 0 ? srcs : src ? [src] : [];
  const hasGallery = galleryImages.length > 1;
  const displayUrl = hasGallery ? galleryImages[0] : (url ?? galleryImages[0] ?? null);

  const persist = (file: Blob) => {
    const reader = new FileReader();
    reader.onload = () => {
      setUrl(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const ingest = async (file: File | undefined | null) => {
    if (!file || !isAcceptable(file)) return;
    if (isHeic(file)) {
      const heic2any = (await import("heic2any")).default;
      const converted = await heic2any({ blob: file, toType: "image/jpeg", quality: 0.9 });
      persist(Array.isArray(converted) ? converted[0] : converted);
      return;
    }
    persist(file);
  };

  return (
    <div
      className={`${styles.slot} ${hasGallery ? styles.gallerySlot : ""} ${over ? styles.over : ""}`}
      onClick={() => {
        if (!displayUrl) inputRef.current?.click();
      }}
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        ingest(e.dataTransfer.files?.[0]);
      }}
    >
      <input
        ref={inputRef}
        type="file"
        accept={`${ACCEPT.join(",")},.heic,.heif`}
        hidden
        onChange={(e) => {
          ingest(e.target.files?.[0]);
          e.target.value = "";
        }}
      />

      {displayUrl ? (
        hasGallery ? (
          <div className={styles.gallery}>
            {galleryImages.map((imgSrc) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={imgSrc} className={styles.galleryImg} src={imgSrc} alt="" />
            ))}
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img className={styles.img} src={displayUrl} alt="" />
        )
      ) : (
        <div className={styles.empty}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="m21 15-5-5L5 21" />
          </svg>
          <div className={styles.cap}>{placeholder}</div>
          <div className={styles.sub}>or browse files</div>
        </div>
      )}

      <div className={styles.ring} />

      {displayUrl && (
        <div className={styles.controls}>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              inputRef.current?.click();
            }}
          >
            Replace
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setUrl(null);
            }}
          >
            Remove
          </button>
        </div>
      )}
    </div>
  );
}