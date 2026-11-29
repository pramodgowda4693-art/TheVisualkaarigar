import Link from "next/link";
import {PageMasthead} from "@/components/layout/PageMasthead";
export default function NotFound(){return <PageMasthead eyebrow="404 · Outside the frame" title={<>This story<br /><em>is elsewhere.</em></>} description="We couldn’t find that page. There is still plenty to explore."><Link href="/" className="studio-button studio-button--gold">Back to the studio</Link><Link href="/work" className="studio-text-link">Explore our work</Link></PageMasthead>;}

