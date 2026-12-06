export type Category = {id:string;label:string;slug:string;description:string;coverImage:string;subcategories?:string[]};
export const categories: Category[] = [
  ["all","All work"],["weddings","Weddings & couples"],["portraits","Portraits"],["live-concerts","Live music"],["celebrations","Family & celebrations"],["parties","Parties"],["corporate-events","Corporate"],["food-beverage","Food & beverage"],["commercial","Commercial"],["receptions","Receptions"],["baby-showers","Baby showers"],["birthdays","Birthdays"],["baby-shoots","Baby shoots"],["sports","Sports"],
].map(([slug,label])=>({id:slug,slug,label,description:`Explore ${label.toLowerCase()} photography by The Visual Kaarigar.`,coverImage:""}));

