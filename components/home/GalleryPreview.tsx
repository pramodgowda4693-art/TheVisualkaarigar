import Image from "next/image";
import Link from "next/link";
const frames = ["family-portraits/outdoor-baby-portrait.jpg", "open-air-live-set/backlit-vocalist.jpg", "portraits-in-ivory/flowers-and-fabric.jpg", "outdoor-couple-portraits/shared-laughter.jpg"];
export function GalleryPreview() {
  return <section className="studio-section gallery-preview site-shell"><div className="section-heading"><div><p className="studio-kicker">Through our lens</p><h2 className="studio-title">A little closer.<br /><em>A little more human.</em></h2></div><Link className="studio-text-link" href="/gallery">View the full gallery</Link></div><div className="gallery-preview__grid">{frames.map((src,i) => <Link key={src} href="/gallery" aria-label="Explore the photography gallery"><Image src={`/media/thumbs/${src.replace('/', '--')}`} alt={["A baby held beside garden greenery", "A live vocalist in bright stage light", "Pink flowers, a brass bowl and ivory fabric", "A couple sharing a laugh"][i]} fill sizes="(max-width: 600px) 50vw, 25vw" /></Link>)}</div></section>;
}
