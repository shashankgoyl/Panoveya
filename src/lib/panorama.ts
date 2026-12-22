/** Lighter copy of a panorama for moving backgrounds (the 360° viewer still loads the full one). */
export function posterOf(src: string) {
  return src.replace(/\.jpg$/, "-poster.jpg");
}
