export const journalCategories = [
  "Wedding & Stories", "Food & Hospitality", "Live Events", "Commercial & Corporate",
  "Sports Photography", "Photography Guides", "Behind the Scenes", "Creative Insights",
] as const;

export type JournalCategory = typeof journalCategories[number];
export const journalPath = (article: { slug: string }) => `/blog/${article.slug}`;
