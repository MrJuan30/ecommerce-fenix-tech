/**
 * Cloudinary video URLs — design.md §7.2 (binding contract).
 */
export const CLOUDINARY_VIDEOS = {
  LOADER:
    "https://res.cloudinary.com/ofs4yolh/video/upload/Fondo_Pantalla_de_carga_animado_mrnuvy.mp4",
  HERO: "https://res.cloudinary.com/ofs4yolh/video/upload/Fondo_home_dcx77u.mp4",
} as const;

/**
 * Poster URL for a Cloudinary video: same URL with a .jpg extension
 * (Cloudinary auto-generates a frame) — design.md §7.2.
 */
export function cloudinaryPoster(videoUrl: string): string {
  return videoUrl.replace(/\.mp4($|\?)/, ".jpg$1");
}
