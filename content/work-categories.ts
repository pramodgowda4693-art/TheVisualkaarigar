import { getProjectsByCategory, type Project } from "./projects";

export const workCategories: WorkCategory[] = [
  {
    slug: "stories",
    label: "Stories",
    workLabel: "Weddings & Stories",
    summary: "Weddings, baby shoots, receptions and traditional celebrations.",
    headline: "Stories, as they unfold.",
    introduction: "The quiet glances, the unguarded laughter, the hands that find each other, and the people who make a moment mean everything. Stories is a collection of weddings, portraits, engagements and celebrations, photographed with an eye for the fleeting, the honest and the deeply personal.",
    detail: "From weddings and receptions to baby portraits and traditional family ceremonies, Stories is about capturing life as it unfolds, honestly, naturally and with feeling.",
    categories: ["weddings", "portraits", "celebrations", "parties", "receptions", "baby-shoots", "baby-showers", "birthdays"],
    services: ["weddings", "baby-shoots", "receptions", "celebrations", "baby-showers", "birthdays", "parties"],
    enquiry: "Enquire About Your Story",
    photo: { src: "/media/projects/outdoor-couple-portraits/playful-run.webp", alt: "A couple run hand in hand along an outdoor path" },
    gallery: "/gallery/weddings",
  },
  {
    slug: "food-beverage",
    label: "Hospitality",
    workLabel: "Food & Beverages",
    summary: "Food, drinks and hospitality, expressed through light, texture and detail.",
    headline: "Crafted to be seen.",
    introduction: "Every dish has a character, every drink has a mood, and every experience begins long before the first taste. From thoughtfully crafted plates and signature beverages to the spaces and people behind them, we bring flavour to life through light, texture, colour and atmosphere.",
    detail: "Beyond what’s served, we look for the craft, details and feeling that make the experience memorable. We photograph food, beverages and hospitality spaces with the same attention to how each will be seen, from menus to campaigns.",
    categories: ["food-beverage"],
    services: ["food-beverage"],
    enquiry: "Discuss Your Brand Shoot",
    photo: {
      src: "/media/preview/hospitality-cover.webp",
      alt: "A vegetable dish with herbs and seeds served on a dark ceramic plate",
      stockCredit: { name: "Alice Pasqual", href: "https://unsplash.com/photos/vegetable-dish-on-black-plate-gDrv3jaD9-c" },
    },
  },
  {
    slug: "commercial",
    label: "Commercial",
    summary: "Brand campaigns, corporate assignments and events, brought into focus.",
    headline: "Your brand, brought into focus.",
    introduction: "Thoughtfully crafted photography and cinematography for businesses, brands and corporate experiences. We create visuals that communicate identity, capture atmosphere and bring your creative vision into focus.",
    detail: "Tell us what you’re launching, who you’re speaking to and where the work will be seen. We can shape a brief around a brand campaign, product photography, team portraits, a conference or corporate event.",
    categories: ["commercial", "corporate-events"],
    services: ["commercial", "corporate-events"],
    enquiry: "Start a Commercial Project",
  },
  {
    slug: "live",
    label: "Live",
    summary: "Concerts, artists and live experiences, captured through light, sound and motion.",
    headline: "Light, Sound & Motion.",
    introduction: "The roar of the crowd, the artist lost in the music, the lights cutting through the darkness, and the energy that takes over a room. Live is about capturing the pulse of concerts, performances and music experiences, where every second unfolds differently.",
    detail: "Beyond the stage, we look for the emotion, movement and connection between artists and audiences. Those photographs let you feel the moment again, long after the music fades.",
    categories: ["live-concerts"],
    services: ["live-concerts"],
    enquiry: "Enquire About Event Coverage",
    photo: { src: "/media/projects/open-air-live-set/raised-microphone.webp", alt: "A vocalist in black and red raises a microphone at an outdoor show" },
    gallery: "/gallery/live-concerts",
  },
  {
    slug: "sports",
    label: "Sports",
    summary: "Marathons, races and other sporting events.",
    headline: "Every stride, every finish.",
    introduction: "Photography and film for marathons and sports events, from the starting line to the finish.",
    detail: "We cover participants, spectators and event highlights, with a plan shaped around your course or venue.",
    categories: ["sports"],
    services: ["sports"],
    enquiry: "Enquire About Sports Coverage",
    photo: {
      src: "/media/preview/sports-cover.webp",
      alt: "Marathon runners passing through a city street in black and white motion blur",
      stockCredit: { name: "Kto.to. Radek", href: "https://unsplash.com/photos/people-running-on-city-street-vU0qYqe65jY" },
    },
  },
];

export const featuredWorkCategories = workCategories.filter(category => category.slug !== "commercial");

export type WorkCategory = {
  slug: string;
  label: string;
  workLabel?: string;
  summary: string;
  headline: string;
  introduction: string;
  detail: string;
  categories: string[];
  services: [string, ...string[]];
  enquiry: string;
  photo?: { src: string; alt: string; stockCredit?: { name: string; href: string } };
  gallery?: string;
};

export function getWorkCategory(slug: string): WorkCategory | undefined {
  return workCategories.find(category => category.slug === slug);
}

export function getWorkCategoryProjects(category: WorkCategory) {
  return getProjectsByCategory("all").filter(project => project.category.some(slug => category.categories.includes(slug)));
}

export function getProjectService(project: Project) {
  const category = workCategories.find(item => project.category.some(slug => item.categories.includes(slug)));
  return category?.services.find(slug => project.category.includes(slug)) ??
    (category?.slug === "stories" ? "stories" : category?.services[0]);
}

export function projectEnquiryHref(project: Project) {
  const service = getProjectService(project);
  const params = new URLSearchParams({ project: project.slug });
  if (service) params.set("service", service);
  return `/book?${params}`;
}
