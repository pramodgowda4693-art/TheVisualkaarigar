import type { MediaAsset } from "@/content/projects";

export function imagePosition({ focalPoint }: Pick<MediaAsset, "focalPoint">) {
  return focalPoint ? `${focalPoint.x}% ${focalPoint.y}%` : undefined;
}
