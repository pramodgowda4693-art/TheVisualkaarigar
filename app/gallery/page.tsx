import { pageMetadata } from "@/lib/seo";
import {PageMasthead} from "@/components/layout/PageMasthead";
import {GalleryCollection} from "@/components/work/GalleryCollection";
export const metadata = pageMetadata({"title":"Photography Gallery","description":"Explore photographs from the TVK portfolio. Filter by category and open any frame for a closer look.","path":"/gallery"});
export default function GalleryPage() {return <><PageMasthead eyebrow="The gallery" title={<>A collection<br /><em>of feelings.</em></>} description="An open invitation to look a little closer. People, performances and moments, photographed by TVK."/><GalleryCollection/></>;}

