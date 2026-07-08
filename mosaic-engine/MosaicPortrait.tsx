"use client";

import { SingleMosaic } from "./mosaic-gallery";
import type { GalleryIndexEntry } from "./gallery";

// The baked triple lives in public/mosaic/. `tileMapSrc` defaults to the
// src → .json sibling; `geometrySrc` is set explicitly. Dimensions match the
// baked composite so the aspect ratio is correct before the image loads.
const ENTRY: GalleryIndexEntry = {
  name: "mohul-beach-medium",
  src: "/mosaic/mohul-beach-medium.jpg",
  w: 750,
  h: 1000,
  alt: "Mohul on the beach, rebuilt from hundreds of New York Knicks frames",
  geometrySrc: "/mosaic/mohul-beach-medium.geometry.json",
};

export default function MosaicPortrait({ className }: { className?: string }) {
  return <SingleMosaic entry={ENTRY} className={className} />;
}
