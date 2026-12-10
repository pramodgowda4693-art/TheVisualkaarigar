import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageMasthead } from "@/components/layout/PageMasthead";
import { services } from "@/content/services";
import { FAQPreview } from "@/components/home/FAQPreview";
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
            {services.filter(service => category.service === service.slug).map(service => (
              <Link className="service-row" key={service.slug} href={`/services/${service.slug}`}>
                <h3>{service.title}</h3>
                <p>{service.shortDescription}</p>
                <span className="studio-text-link">Explore service</span>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </section>
    <FAQPreview />
  </>;
}

