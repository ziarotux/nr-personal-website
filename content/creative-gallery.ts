export const creativeCategories = [
  "Event Posters",
  "Apparel Design",
  "Event Graphics",
  "Video & Multimedia",
] as const;

export type CreativeCategory = (typeof creativeCategories)[number];
export type CreativeImageMode = "contain" | "cover";

export type CreativeGalleryItem = {
  id: string;
  category: CreativeCategory;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  isPlaceholder: boolean;
  aspectRatio?: string;
  displayMode?: CreativeImageMode;
  objectPosition?: string;
};

export const creativeGalleryItems: CreativeGalleryItem[] = [
  {
    id: "event-poster-placeholder",
    category: "Event Posters",
    src: "/creative/placeholders/event-posters.svg",
    width: 900,
    height: 1200,
    alt: "Labeled placeholder image for the Event Posters category; not actual portfolio work.",
    caption: "Placeholder image — Event Posters",
    isPlaceholder: true,
    aspectRatio: "3 / 4",
    displayMode: "contain",
  },
  {
    id: "apparel-design-placeholder",
    category: "Apparel Design",
    src: "/creative/placeholders/apparel-design.svg",
    width: 1000,
    height: 1000,
    alt: "Labeled placeholder image for the Apparel Design category; not actual portfolio work.",
    caption: "Placeholder image — Apparel Design",
    isPlaceholder: true,
    aspectRatio: "1 / 1",
    displayMode: "contain",
  },
  {
    id: "event-graphics-placeholder",
    category: "Event Graphics",
    src: "/creative/placeholders/event-graphics.svg",
    width: 1600,
    height: 1000,
    alt: "Labeled placeholder image for the Event Graphics category; not actual portfolio work.",
    caption: "Placeholder image — Event Graphics",
    isPlaceholder: true,
    aspectRatio: "8 / 5",
    displayMode: "contain",
  },
  {
    id: "video-multimedia-placeholder",
    category: "Video & Multimedia",
    src: "/creative/placeholders/video-multimedia.svg",
    width: 1600,
    height: 900,
    alt: "Labeled placeholder image for the Video & Multimedia category; not actual portfolio work.",
    caption: "Placeholder image — Video & Multimedia",
    isPlaceholder: true,
    aspectRatio: "16 / 9",
    displayMode: "contain",
  },
];
