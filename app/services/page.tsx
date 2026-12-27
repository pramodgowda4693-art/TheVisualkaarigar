import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageMasthead } from "@/components/layout/PageMasthead";
import { services } from "@/content/services";
import { FAQPreview } from "@/components/home/FAQPreview";
import { ArrowUpRight } from "lucide-react";
import { ResponsivePhoto } from "@/components/media/ResponsivePhoto";
import { workCategories } from "@/content/work-categories";
import { studioMedia } from "@/content/visuals";

// Production stills illustrate services without published assignments.
const previews: Record<string, string> = {
  "corporate-events": studioMedia.crew.src,
  commercial: studioMedia.camera.src,
  cinematography: "/media/studio/in-motion.jpg",
  "baby-showers": "/media/projects/family-ceremony/decorated-cradle.webp",
  birthdays: "/media/projects/celebration-in-song/group-cheering.webp",
  receptions: "/media/projects/celebration-in-song/dancing-together.webp",
  celebrations: "/media/projects/family-ceremony/family-together.webp",
  "baby-shoots": "/media/projects/family-portraits/outdoor-baby-portrait.webp",
};

const serviceGroups = [
  { slug: "live", label: "Live", service: "live-concerts", work: "live" },
  { slug: "corporate", label: "Corporate", service: "corporate-events", work: "commercial" },
  { slug: "commercial", label: "Commercial", service: "commercial", work: "commercial" },
  { slug: "hospitality", label: "Food & hospitality", service: "food-beverage", work: "food-beverage" },
  { slug: "stories", label: "Weddings & celebrations", service: "weddings", work: "stories" },
  { slug: "sports", label: "Sports", service: "sports", work: "sports" },
  { slug: "film", label: "Cinematography", service: "cinematography" },
];
export const metadata = pageMetadata({"title":"Photography & Film Services in Bengaluru","description":"Photography for brands, corporate events, food, weddings, live performances and personal celebrations.","path":"/services"});
export default function ServicesPage() {
  return <><PageMasthead eyebrow="What we do" title={<>Your world.<br /><em>Our perspective.</em></>} description="Thoughtful photography and films, shaped around your people, your brand and the moments that matter." />
    <section className="site-shell service-collections" aria-label="Photography and film services">
      {serviceGroups.map(category => (
        <div className="service-collection" key={category.slug} id={category.slug}>
          <div className="service-collection-intro">
            <h2>{category.label}</h2>
            {category.work && <Link className="studio-text-link" href={`/work/${category.work}`}>Explore {category.label} Work</Link>}
          </div>
          <div>
            {services.filter(service => category.service === service.slug ||
              (category.slug === "stories" && !serviceGroups.some(group => group.service === service.slug))).map(service => {
              const photo = workCategories.find(group => group.slug === category.work)?.photo;
              const src = previews[service.slug] || service.heroImage || photo?.src;
              return (
                <Link className="service-row" key={service.slug} href={`/services/${service.slug}`}>
                  <div>
                    <h3>{service.title}</h3>
                    <p>{service.shortDescription}</p>
                    <span className="studio-text-link">Explore service <ArrowUpRight size={15} aria-hidden="true" /></span>
                  </div>
                  {src && <div className="service-thumb">
                    <ResponsivePhoto src={src} alt="" fill sizes="(max-width: 760px) 30vw, 180px" />
                    {photo?.stockCredit && <span className="work-category-photo-credit">Illustrative photo</span>}
                  </div>}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </section>
    <FAQPreview />
  </>;
}

