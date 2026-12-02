import Image from "next/image";
import Link from "next/link";
import { getProjectBySlug } from "@/content/projects";
import { imagePosition } from "@/lib/media";

const liveProject = getProjectBySlug("open-air-live-set");
const performers = ["The Raghu Dixit Project", "Rajesh Krishnan", "Mythri Iyer"];

export function StudioExperience() {
  return (
    <section className="studio-experience" aria-labelledby="studio-experience-title">
      <div className="site-shell studio-section studio-experience-inner">
        <div>
          <p className="studio-kicker">Live Photography Experience</p>
          <h2 className="studio-title" id="studio-experience-title">From the crowd <em>to the stage.</em></h2>
          <p>Kartik has photographed live performances by {performers[0]}, {performers[1]} and {performers[2]}.</p>
          <p>His assignments have taken him across Bengaluru, Mysuru, Belagavi, Mumbai and beyond.</p>
          <Link className="studio-text-link" href="/work/live">Explore Live Work</Link>
        </div>
        {liveProject?.published && (
          <figure>
            <div className="experience-photo">
              <Image src={liveProject.coverImage.src} alt={liveProject.coverImage.alt} fill sizes="(max-width: 700px) 100vw, 50vw" style={{ objectPosition: imagePosition(liveProject.coverImage) }} />
            </div>
            <figcaption><Link className="studio-text-link" href={`/work/${liveProject.slug}`}>{liveProject.title}</Link></figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
