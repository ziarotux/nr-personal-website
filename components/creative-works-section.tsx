"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  creativeCategories,
  creativeGalleryItems,
  type CreativeCategory,
  type CreativeGalleryItem,
} from "@/content/creative-gallery";

type CategoryFilter = CreativeCategory | "All";

function GalleryImage({
  item,
  preview = false,
}: {
  item: CreativeGalleryItem;
  preview?: boolean;
}) {
  const [unavailable, setUnavailable] = useState(false);
  const displayMode = item.displayMode ?? "contain";
  const aspectRatio = item.aspectRatio
    ? { aspectRatio: item.aspectRatio }
    : undefined;

  return (
    <div
      className={`creative-media${preview ? " creative-media-preview" : ""}`}
      style={aspectRatio}
    >
      {unavailable ? (
        <div className="creative-image-fallback" role="img" aria-label="Image unavailable">
          <span>Image unavailable</span>
          <span>{item.category}</span>
        </div>
      ) : (
        <Image
          src={item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          sizes={preview ? "90vw" : "(max-width: 48rem) 100vw, (max-width: 64rem) 50vw, 33vw"}
          className={`creative-image${displayMode === "cover" ? " creative-image-cover" : ""}`}
          style={
            displayMode === "cover"
              ? { objectFit: "cover", objectPosition: item.objectPosition ?? "50% 50%" }
              : { objectFit: "contain", objectPosition: item.objectPosition ?? "50% 50%" }
          }
          onError={() => setUnavailable(true)}
        />
      )}
    </div>
  );
}

export function CreativeWorksSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [activeItem, setActiveItem] = useState<CreativeGalleryItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visibleItems = creativeGalleryItems.filter(
    (item) => activeCategory === "All" || item.category === activeCategory,
  );

  function openPreview(item: CreativeGalleryItem) {
    setActiveItem(item);
    dialogRef.current?.showModal();
  }

  function closePreview() {
    dialogRef.current?.close();
  }

  return (
    <section
      className="creative-works-section"
      id="creative-works"
      aria-labelledby="creative-works-title"
    >
      <div className="creative-works-layout editorial-grid">
        <header className="creative-works-heading">
          <p className="eyebrow">Creative Works / Visual Portfolio</p>
          <h2 id="creative-works-title">Creative Works</h2>
          <p>
            An assortment of visual work created for church events, youth
            ministry, and creative projects.
          </p>
        </header>

        <div className="creative-gallery-content">
          <div className="creative-filters" role="group" aria-label="Filter creative work by category">
            <button
              type="button"
              className="creative-filter"
              aria-pressed={activeCategory === "All"}
              onClick={() => setActiveCategory("All")}
            >
              All
            </button>
            {creativeCategories.map((category) => (
              <button
                type="button"
                className="creative-filter"
                aria-pressed={activeCategory === category}
                key={category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="creative-gallery-grid">
            {visibleItems.map((item) => (
              <figure className="creative-figure" key={item.id}>
                <button
                  className="creative-preview-trigger"
                  type="button"
                  aria-label={`Open preview: ${item.caption}`}
                  onClick={() => openPreview(item)}
                >
                  <GalleryImage item={item} />
                </button>
                <figcaption className="creative-caption">
                  <span>{item.caption}</span>
                  {item.isPlaceholder && (
                    <span className="creative-placeholder-label">Placeholder</span>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>

      <dialog
        className="creative-lightbox"
        ref={dialogRef}
        aria-labelledby="creative-preview-title"
        onClose={() => setActiveItem(null)}
      >
        <div className="creative-lightbox-content">
          <header className="creative-lightbox-header">
            <h2 id="creative-preview-title">
              {activeItem?.category ?? "Creative work preview"}
            </h2>
            <button
              className="creative-lightbox-close"
              type="button"
              onClick={closePreview}
            >
              Close preview
            </button>
          </header>
          {activeItem && (
            <figure className="creative-lightbox-figure">
              <GalleryImage item={activeItem} preview />
              <figcaption className="creative-caption">
                <span>{activeItem.caption}</span>
                {activeItem.isPlaceholder && (
                  <span className="creative-placeholder-label">Placeholder</span>
                )}
              </figcaption>
            </figure>
          )}
        </div>
      </dialog>
    </section>
  );
}
