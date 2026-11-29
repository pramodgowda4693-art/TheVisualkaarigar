import { clientProjects } from "./client-projects";

export type MediaAsset = {
  id: string;
  src: string;
  alt: string;
  kind: 'image' | 'video';
  width?: number;
  height?: number;
  focalPoint?: { x: number; y: number };
  poster?: string;
  placeholder: boolean;
  rightsApproved: boolean;
  credit?: string;
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  category: string[];
  tags: string[];
  client?: string;
  year?: number;
  location?: string;
  featured: boolean;
  published: boolean;
  coverImage: MediaAsset;
  heroImage?: MediaAsset;
  brief?: string;
  description: string;
  deliverables: string[];
  mediaType: 'photo' | 'video' | 'both';
  gallery: MediaAsset[];
  related?: string[];
};

export const liveVocalPerformance: Project = {
  id: "p007",
  slug: "live-vocal-performance",
  title: "Live Vocal Performance",
  category: ["live-concerts"],
  tags: ["Live Music", "Performance Photography"],
  featured: true,
  published: true,
  coverImage: {
    id: "img007",
    src: "/media/projects/live-vocal-performance/performance.webp",
    alt: "A vocalist sings into a handheld microphone beneath warm draped lights",
    kind: "image",
    width: 1620,
    height: 2160,
    focalPoint: { x: 47, y: 16 },
    placeholder: false,
    rightsApproved: false,
  },
  description: "A close-up from a live vocal performance, paired with wider photographs that show the room and the audience.",
  deliverables: [],
  mediaType: "photo",
  gallery: [
    {
      id: "img008",
      src: "/media/projects/live-vocal-performance/photo-essay.webp",
      alt: "Two photographs of a vocalist performing beneath fabric canopies and string lights",
      kind: "image",
      width: 1620,
      height: 2160,
      placeholder: false,
      rightsApproved: false,
    },
  ],
};

export const projects: Project[] = [liveVocalPerformance, ...clientProjects];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug && !p.coverImage.placeholder);
}

export function getProjectsByCategory(categoryId: string): Project[] {
  return projects.filter(
    (project) => project.published && !project.coverImage.placeholder && (categoryId === "all" || project.category.includes(categoryId)),
  );
}

export function getFeaturedProjects(): Project[] {
  return getProjectsByCategory("all").filter((project) => project.featured);
}

export function isProjectIndexable(project: Project): boolean {
  const photos = [project.coverImage, ...(project.heroImage ? [project.heroImage] : []), ...project.gallery];
  return project.published && photos.every((photo) => photo.rightsApproved && !photo.placeholder);
}
