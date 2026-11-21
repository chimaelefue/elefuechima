"use client";

import { useEffect } from "react";
import Image from "next/image";

interface ImageGalleryProps {
  images: string[];
  title: string;
  currentIndex: number;
  setCurrentIndex: (index: number) => void;
}

export default function ImageGallery({ images, title, currentIndex, setCurrentIndex }: ImageGalleryProps) {
  useEffect(() => {
    if (images.length < 2) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") setCurrentIndex((currentIndex + 1) % images.length);
      if (event.key === "ArrowLeft") setCurrentIndex((currentIndex - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [currentIndex, images.length, setCurrentIndex]);

  if (images.length === 0) return null;

  const label = `${String(currentIndex + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;

  return (
    <figure className="my-6">
      <div className="overflow-hidden rounded-md border border-line bg-surface">
        <Image
          key={images[currentIndex]}
          src={images[currentIndex]}
          alt={`${title}, view ${currentIndex + 1}`}
          width={1600}
          height={1000}
          sizes="(min-width: 1120px) 1120px, 100vw"
          className="h-auto w-full"
          priority
        />
      </div>
      <figcaption className="mt-4 flex items-center justify-between gap-4">
        <div className="flex gap-2">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={`Show image ${index + 1}`}
              aria-current={currentIndex === index}
              className={`relative h-14 w-20 overflow-hidden rounded-md border bg-surface ${
                currentIndex === index ? "border-paper" : "border-line opacity-60 hover:opacity-100"
              }`}
            >
              <Image src={image} alt="" fill sizes="80px" className="object-contain" />
            </button>
          ))}
        </div>
        <p className="font-mono text-[11px] tracking-[0.16em] text-faint">{label}</p>
      </figcaption>
    </figure>
  );
}
