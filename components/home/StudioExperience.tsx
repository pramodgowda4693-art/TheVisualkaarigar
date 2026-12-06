import Link from "next/link";
import { getProjectBySlug } from "@/content/projects";
import { ProjectCard } from "@/components/work/ProjectCard";
import { PortfolioRail } from "./PortfolioRail";

const featuredArtists = ["the-raghu-dixit-project", "rajesh-krishnan", "the-yellow-diary-live"];

export function StudioExperience() {
  return (
    <section className="studio-experience" aria-labelledby="studio-experience-title">
      <div className="studio-section site-shell">
        <div className="section-heading">
          <div>
            <p className="studio-kicker">Featured Artists</p>
            <h2 className="studio-title" id="studio-experience-title">From the crowd <em>to the stage.</em></h2>
          </div>
          <Link className="studio-text-link" href="/work/live">Explore Live Work</Link>
        </div>
        <PortfolioRail label="artist photographs">
          {featuredArtists.map(slug => {
            const project = getProjectBySlug(slug);
            return project?.published && <ProjectCard key={slug} project={project} sizes="(max-width: 699px) 80vw, 40vw" />;
          })}
        </PortfolioRail>
      </div>
    </section>
  );
}
