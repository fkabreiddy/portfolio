import type { ProjectImage } from "./project.types";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

interface ProjectGalleryProps {
  title: string;
  images: readonly ProjectImage[];
  onClose: () => void;
}

/**
 * Accessible modal gallery. Loaded lazily (React.lazy) only when a visitor
 * opens it, so it doesn't weigh on the initial bundle.
 */
export default function ProjectGallery({
  title,
  images,
  onClose,
}: ProjectGalleryProps) {
  const [index, setIndex] = useState(0);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const isFirst = index === 0;
  const isLast = index === images.length - 1;

  const showPrev = useCallback(() => setIndex((i) => Math.max(0, i - 1)), []);
  const showNext = useCallback(
    () => setIndex((i) => Math.min(images.length - 1, i + 1)),
    [images.length],
  );

  // Keyboard navigation + lock page scroll while the dialog is open.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose, showPrev, showNext]);

  const current = images[index];

  if (!current) return null;

  const navButton =
    "cursor-pointer bg-blue-600 p-3 text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-40";

  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-neutral-950/90 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        aria-label={`${title} screenshots`}
        aria-modal="true"
        className="flex w-full max-w-6xl flex-col items-center gap-3"
        role="dialog"
      >
        <div className="flex w-full items-center justify-center gap-3">
          <button
            aria-label="Previous image"
            className={navButton}
            disabled={isFirst}
            type="button"
            onClick={showPrev}
          >
            <ArrowLeft size={16} />
          </button>
          <img
            key={current.src}
            alt={current.alt}
            className="max-h-[75vh] w-[80%] object-contain"
            decoding="async"
            src={current.src}
          />
          <button
            aria-label="Next image"
            className={navButton}
            disabled={isLast}
            type="button"
            onClick={showNext}
          >
            <ArrowRight size={16} />
          </button>
        </div>
        <p aria-live="polite" className="text-sm text-neutral-400">
          {current.alt} · {index + 1}/{images.length}
        </p>
        <button
          ref={closeButtonRef}
          className="inline-flex cursor-pointer items-center gap-1 bg-blue-600 px-3 py-1 text-white"
          type="button"
          onClick={onClose}
        >
          <X size={14} /> Close
        </button>
      </div>
    </div>
  );
}
