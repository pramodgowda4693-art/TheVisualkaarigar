import { getProjectsByCategory, type MediaAsset } from "./projects";
export function getGalleryPhotos(category = "all"): MediaAsset[] {
  const seen = new Set<string>();
  return getProjectsByCategory(category).flatMap(project => [project.coverImage, ...project.gallery]).filter(photo => {
    if (photo.kind !== "image" || photo.placeholder || seen.has(photo.src)) return false;
    seen.add(photo.src); return true;
  });
}
