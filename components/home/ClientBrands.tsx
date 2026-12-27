import { MotionPause } from "@/components/motion/MotionPause";
import Image from "next/image";
import { Marquee } from "@/components/motion/Marquee";

const clients = [
  { name: "The Pump House", location: "Whitefield", logo: "pump-house.png", surface: "pump" },
  { name: "Tall Oaks", location: "Bengaluru", logo: "tall-oaks.png", surface: "tall" },
  { name: "Singapore Street", logo: "singapore-street.jpg", surface: "singapore" },
  { name: "EVO", location: "Jayanagar", logo: "evo-jayanagar.jpg", surface: "evo" },
  { name: "Kling Brewery", location: "Church Street", logo: "kling-brewery.png", surface: "kling" },
];

export function ClientBrands() {
  const marks = clients.map(({ name, location, logo, surface }) => (
    <li key={name}>
      <figure>
        <div className="client-brand-mark" data-brand={surface}>
          <Image src={`/media/clients/${logo}`} alt="" fill sizes="(max-width: 700px) 168px, 260px" />
        </div>
        <figcaption>{name}{location && <span>{location}</span>}</figcaption>
      </figure>
    </li>
  ));

  return (
    <section className="studio-section site-shell client-brands" aria-labelledby="client-brands-title">
      <div className="section-heading">
        <h2 className="studio-title" id="client-brands-title">Brands we’ve <em>worked with.</em></h2>
        <MotionPause />
      </div>
      <Marquee label="Client logos" variant="logos" primary={marks} repeat={marks} />
    </section>
  );
}
