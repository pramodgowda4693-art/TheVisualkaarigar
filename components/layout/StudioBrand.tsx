import Link from "next/link";
import Image from "next/image";
import { studioMedia } from "@/content/visuals";

export function StudioBrand() {
  return (
    <Link className="studio-brand" href="/" aria-label="The Visual Kaarigar home">
      <Image className="studio-brand__mark" src={studioMedia.logoMark} alt="" width={366} height={220} />
      <Image className="studio-brand__wordmark" src={studioMedia.logoWordmark} alt="" width={366} height={31} />
    </Link>
  );
}
