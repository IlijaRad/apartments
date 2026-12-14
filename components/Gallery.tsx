"use client";

import Image from "next/image";
import {
  createContext,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { photos } from "@/app/property";

const OpenPhoto = createContext<((src: string) => void) | null>(null);

type PhotoProps = {
  src: string;
  alt: string;
  sizes: string;
  className: string;
};

export function PhotoButton({ src, alt, sizes, className }: PhotoProps) {
  const open = useContext(OpenPhoto);
  if (!open) throw new Error("PhotoButton requires a Gallery");
  return (
    <button
      type="button"
      className={`group relative overflow-hidden cursor-zoom-in focus-visible:-outline-offset-4 ${className}`}
      aria-label={`Open gallery: ${alt}`}
      aria-haspopup="dialog"
      onClick={() => open(src)}
    >
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      <span
        aria-hidden="true"
        className="absolute right-3 bottom-3 rounded-full bg-black/45 p-2 text-white transition-colors group-hover:bg-black/55"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="10" cy="10" r="7" />
          <path d="M15 15l6 6M7 10h6M10 7v6" />
        </svg>
      </span>
    </button>
  );
}

const control =
  "absolute z-10 grid size-11 place-items-center rounded-full bg-black/45 text-white ring-1 ring-white/15 backdrop-blur-md transition-colors hover:bg-black/55";

function Icon({ path }: { path: string }) {
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  );
}

export default function Gallery({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  function open(src: string) {
    setIndex(photos.findIndex((photo) => photo.src === src));
    dialog.current?.showModal();
  }
  function move(step: number) {
    setIndex((current) =>
      current === null
        ? null
        : (current + step + photos.length) % photos.length,
    );
  }
  const photo = index === null ? null : photos[index];
  return (
    <OpenPhoto.Provider value={open}>
      {children}
      <dialog
        ref={dialog}
        aria-label="Photo gallery"
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-black text-white backdrop:bg-black"
        onClose={() => setIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
      >
        <button
          type="button"
          className={control + " left-4 top-4"}
          aria-label="Close gallery"
          onClick={() => dialog.current?.close()}
        >
          <Icon path="M6 6l12 12M18 6 6 18" />
        </button>
        {photo && (
          <>
            <div
              className="absolute inset-0 touch-pinch-zoom"
              onTouchStart={({ touches }) => {
                start.current =
                  touches.length === 1
                    ? { x: touches[0].clientX, y: touches[0].clientY }
                    : null;
              }}
              onTouchEnd={({ changedTouches }) => {
                if (!start.current) return;
                const dx = changedTouches[0].clientX - start.current.x;
                const dy = changedTouches[0].clientY - start.current.y;
                start.current = null;
                if (Math.abs(dx) > Math.max(45, Math.abs(dy)))
                  move(dx < 0 ? 1 : -1);
              }}
            >
              <Image
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="100vw"
                loading="eager"
                className="gallery-image object-contain"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-black/65 to-transparent px-3 pb-5 pt-8">
              {photos.map(({ src, alt }, i) => (
                <button
                  key={src}
                  type="button"
                  aria-label={`View ${alt}`}
                  aria-current={i === index ? "true" : undefined}
                  className="group relative h-12 w-16 min-w-0 px-0.5"
                  onClick={() => setIndex(i)}
                >
                  <span className="relative block h-9 overflow-hidden rounded-sm opacity-75 transition-opacity group-hover:opacity-85 group-aria-current:z-10 group-aria-current:opacity-100 group-aria-current:ring-2 group-aria-current:ring-white md:h-11">
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </span>
                </button>
              ))}
            </div>
          </>
        )}
        <button
          type="button"
          className={control + " left-3 top-1/2 -translate-y-1/2"}
          aria-label="Previous photo"
          onClick={() => move(-1)}
        >
          <Icon path="M15 5l-7 7 7 7" />
        </button>
        <p className="sr-only" aria-live="polite">
          {index !== null && `${index + 1} / ${photos.length} ${photo?.alt}`}
        </p>
        <button
          type="button"
          className={control + " right-3 top-1/2 -translate-y-1/2"}
          aria-label="Next photo"
          onClick={() => move(1)}
        >
          <Icon path="M9 5l7 7-7 7" />
        </button>
      </dialog>
    </OpenPhoto.Provider>
  );
}
