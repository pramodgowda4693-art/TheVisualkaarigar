import { getProjectsByCategory } from "./projects";
export type Service = {
  id: string; slug: string; title: string; group: string; shortDescription: string; fullDescription: string;
  deliverables: string[]; heroImage: string; heroImagePosition?: string; galleryImages: string[];
  process: string[]; faqs: { question: string; answer: string }[]; relatedProjects: string[];
};
const definitions = [
  ["commercial", "Brand & product", "Commercial", "A considered visual identity for the things you create.", "For product launches, brand stories and imagery that belongs across your website and campaigns.", "Products and usage|Visual references|Shot list and formats"],
  ["corporate-events", "Corporate photography", "Commercial", "The people, purpose and moments behind your business.", "For conferences, launches, team portraits and business gatherings. Build a brief around the people and moments you need to document.", "Event schedule|Key people and moments|Publication requirements"],
  ["food-beverage", "Food & beverage", "Commercial", "Texture, atmosphere and the pleasure of a good table.", "For restaurants, cafés and food brands. Discuss the menu, setting and intended use of your imagery so the shoot reflects your point of view.", "Menu and dishes|Setting and styling|Digital and print formats"],
  ["weddings", "Weddings & couples", "Celebrations", "A story that belongs to the two of you.", "From a quiet couple session to the people gathered on your wedding day, we approach the story with attention to expression, connection and the details you care about.", "Dates and locations|Ceremonies and key moments|Photography and film preferences"],
  ["live-concerts", "Live performances", "Events", "The energy on stage. The feeling in the crowd.", "Photography of live music, performers and the atmosphere around them. Explore our performance stories and talk through the access, timing and coverage your event needs.", "Performance schedule|Venue access|Stage and audience coverage"],
  ["parties", "Parties", "Events", "The kind of night you want to remember.", "Bring the people, music and atmosphere. We will discuss how to document the gathering, from candid connections to the moments everyone shares.", "Venue and guest count|Event timings|Highlights and group photographs"],
  ["receptions", "Receptions", "Celebrations", "The people who make a celebration yours.", "A reception is a gathering of stories. Share the running order, the people you want photographed and the details that deserve attention.", "Running order|Family and guest groups|Venue and details"],
  ["baby-showers", "Baby showers", "Celebrations", "A new chapter, surrounded by your favourite people.", "Plan a thoughtful record of your celebration, with family portraits, small details and moments of anticipation. Discuss your preferences before the day.", "Family portraits|Celebration details|Timing and setting"],
  ["birthdays", "Birthdays", "Celebrations", "Another year. A whole new set of memories.", "From small family gatherings to milestone parties, plan photography around the people and moments that make the occasion personal.", "Celebration schedule|Group portraits|Key moments"],
  ["celebrations", "Family & celebrations", "Celebrations", "Small gestures. Big feelings. Your people.", "Family portraits and gatherings, photographed with attention to the relationships at their centre. Share your ideas for a session or celebration.", "Family and occasion|Preferred location|Portraits and candid moments"],
  ["baby-shoots", "Baby shoots", "Celebrations", "Baby and family portraits at a pace that suits you.", "Plan a baby portrait session at home or outdoors, with room for family photographs and candid details.", "Timing and setting|Baby and family portraits|Preferred photographs"],
  ["sports", "Sports events", "Events", "Coverage for marathons, races and other sporting events.", "We plan photography and film around your course or venue, with coverage for participants, spectators and the moments that bring the event together.", "Course or venue access|Event schedule|Athletes and key moments"],
  ["cinematography", "Cinematography", "Film", "Films for celebrations, live events and brands.", "Discuss where your film will be seen, what needs to be captured and whether sound, interviews or multiple cuts are important to your brief. Photography and film can be planned together.", "Story or event schedule|Sound and interview needs|Length, aspect ratio and delivery formats"],
];
export const services: Service[] = definitions.map(([slug, title, group, shortDescription, fullDescription, scope]) => {
  const projects = getProjectsByCategory(slug);
  const cover = projects[0]?.coverImage;
  return { id: slug, slug, title, group, shortDescription, fullDescription, deliverables: scope.split("|"), heroImage: cover?.src ?? "", galleryImages: [], relatedProjects: projects.slice(0,3).map(p => p.slug), process: ["Discover", "Plan", "Capture", "Deliver"],
    faqs: [{ question: `How do I enquire about ${title.toLowerCase()}?`, answer: "Call Kartik on +91 63638 52527, or prepare your brief and share it with @thevisualkaarigar.in on Instagram." },
      { question: "What is included and when will the images be ready?", answer: "Coverage, edited images, usage, pricing and the delivery schedule are agreed for each project. Discuss these details with Kartik before confirming your booking." }] };
});

