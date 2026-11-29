export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Our Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export const siteConfig = {
  name: "The Visual Kaarigar",
  shortName: "TVK",
  tagline: "The art of seeing.",
  description: "Photography and cinematography for brands, people and moments that matter.",
  url: "https://thevisualkaarigar.com",
  showreel: null as { src: string; poster?: string } | null,

  contact: {
    founder: "Kartik Shigli",
    email: "",
    phone: "+916363852527",
    displayPhone: "+91 63638 52527",
    phoneHref: "tel:+916363852527",
    location: "Bengaluru, India",
  },

  social: {
    instagram: "https://www.instagram.com/thevisualkaarigar.in/",
    instagramHandle: "thevisualkaarigar.in",
    facebook: "",
    youtube: "",
    linkedin: "",
  },

  cta: {
    primary: "Start a Project",
    secondary: "Explore Our Work",
    tertiary: "Tell Us Your Story",
    watch: "Watch Showreel",
    quote: "Request a Quote",
  },
};
