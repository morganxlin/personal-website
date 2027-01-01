import type { ImageMetadata } from "astro";
import entries from "./data/photos.json";

type Photo = {
  file: string;
  alt?: string;
  caption?: string;
  place?: string;
  placeLabel?: string;
  date?: string;
  sample?: boolean;
};

const files = import.meta.glob<ImageMetadata>("./photos/*.{jpg,jpeg,png,webp,avif,gif,svg,JPG,JPEG,PNG,WEBP,AVIF,GIF}", {
  eager: true,
  import: "default",
});
const details: Photo[] = entries;
const photos: Photo[] = details.filter(photo => files["./photos/" + photo.file]);
const listed = new Set(details.map(item => item.file));

// Photos with captions come first, followed by new files dropped in the folder.
for (const path of Object.keys(files)) {
  const file = path.slice("./photos/".length);
  if (!file.endsWith(".svg") && !listed.has(file)) {
    photos.push({ file });
  }
}
const showSamples = photos.every(photo => photo.sample);
export const album = photos.filter(photo => showSamples || !photo.sample).map(photo => ({
  ...photo,
  image: files["./photos/" + photo.file],
  place: photo.place?.trim(),
  alt: photo.alt || photo.caption || photo.file.replace(/\.[^.]+$/, "").replace(/[-_]/g, " "),
}));
