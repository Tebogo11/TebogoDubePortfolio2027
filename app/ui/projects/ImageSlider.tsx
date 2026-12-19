"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { WorkImage } from "@/lib/work";
import Image from "next/image";

const frameClass =
  "relative block aspect-[16/10] h-full w-full cursor-pointer border-4 border-primary bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua";

const iconButtonClass =
  "grid size-10 shrink-0 cursor-pointer place-items-center border-0 bg-[#131327]/80 p-0 leading-none text-accent hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua";

const ImageSlider = ({ images }: { images: WorkImage[] }) => {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const count = images.length;
  const active = count === 0 ? 0 : ((index % count) + count) % count;
  const current = images[active];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  if (!current) return null;

  const hasSrc = current.src.trim().length > 0;

  const step = (delta: number) => {
    setIndex((value) => (value + delta + count) % count);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
  };

  return (
    <div
      className="w-full shrink-0 md:w-[min(42%,420px)]"
      onKeyDown={onKeyDown}
    >
      {hasSrc ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <button
            type="button"
            onClick={() => step(1)}
            aria-label={`Next image. Showing ${active + 1} of ${count}: ${current.alt}`}
            className={frameClass}
          >
            <Image
              src={current.src}
              alt={current.alt}
              fill
              sizes="(max-width: 768px) 100vw, 420px"
              quality={90}
              className="object-cover"
            />
          </button>
          <button
            type="button"
            aria-label="View full screen"
            onClick={() => setOpen(true)}
            className={cn(
              iconButtonClass,
              "absolute top-2 right-2 z-10 size-8",
            )}
          >
            <Maximize2 className="size-4" strokeWidth={2.25} aria-hidden />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => step(1)}
          aria-label={`Next image. Showing ${active + 1} of ${count}: ${current.alt}`}
          className={cn(
            frameClass,
            "flex flex-col items-center justify-center gap-1 border border-white/15 bg-[#1c1c36] px-6 text-center font-normal",
          )}
        >
          <span className="text-[13px] font-bold tracking-[0.16em] text-aqua">
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(count).padStart(2, "0")}
          </span>
          <span className="text-[13px] leading-snug text-accent/75">
            {current.alt}
          </span>
        </button>
      )}

      <div
        className="mt-3 flex items-center justify-center gap-2"
        role="group"
        aria-label="Images"
      >
        {images.map((image, imageIndex) => (
          <button
            key={`${image.alt}-${imageIndex}`}
            type="button"
            aria-label={image.alt}
            aria-pressed={imageIndex === active}
            onClick={() => setIndex(imageIndex)}
            className="group grid size-4 cursor-pointer place-items-center border-0 bg-transparent p-0 leading-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
          >
            <span
              aria-hidden="true"
              className={cn(
                "size-2",
                imageIndex === active
                  ? "bg-primary"
                  : "bg-primary/50 opacity-70",
              )}
            />
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-label={current.alt}
        className="fixed inset-0 z-[80] m-0 hidden h-dvh w-dvw max-h-none max-w-none grid-rows-[auto_minmax(0,1fr)] border-0 bg-[#0e0e20]/95 p-3 text-accent open:grid md:p-5"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setOpen(false);
        }}
        onKeyDown={(event) => {
          if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
          event.preventDefault();
          event.stopPropagation();
          step(event.key === "ArrowRight" ? 1 : -1);
        }}
      >
        <div className="flex items-center justify-between">
          <p className="p-0 text-[13px] leading-none tracking-[0.16em] text-aqua">
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(count).padStart(2, "0")}
          </p>
          <button
            type="button"
            aria-label="Close"
            onClick={() => setOpen(false)}
            className={iconButtonClass}
          >
            <X className="size-5" strokeWidth={2.25} aria-hidden />
          </button>
        </div>

        <div className="grid min-h-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 md:gap-4">
          <button
            type="button"
            aria-label="Previous image"
            onClick={() => step(-1)}
            className={iconButtonClass}
          >
            <ChevronLeft className="size-5" strokeWidth={2.25} aria-hidden />
          </button>

          <div
            className="relative mx-auto aspect-[297/210] h-auto w-[min(29.7cm,100%)] max-h-full"
            onClick={(event) => event.stopPropagation()}
          >
            {hasSrc ? (
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                fill
                sizes="(min-width: 29.7cm) 29.7cm, 100vw"
                quality={90}
                className="object-contain"
              />
            ) : (
              <div className="flex h-full items-center justify-center border border-white/15 bg-[#1c1c36] px-6 text-center">
                <p className="p-0 text-[13px] leading-snug text-accent/75">
                  {current.alt}
                </p>
              </div>
            )}
          </div>

          <button
            type="button"
            aria-label="Next image"
            onClick={() => step(1)}
            className={iconButtonClass}
          >
            <ChevronRight className="size-5" strokeWidth={2.25} aria-hidden />
          </button>
        </div>
      </dialog>
    </div>
  );
};

export default ImageSlider;
