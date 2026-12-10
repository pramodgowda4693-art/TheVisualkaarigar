import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import {PageMasthead} from "@/components/layout/PageMasthead";
import {siteConfig} from "@/content/site";
export const metadata = pageMetadata({"title":"Continue Your Enquiry","description":"Continue your conversation with The Visual Kaarigar about your photography or film enquiry.","path":"/thank-you","index":false});
export default function EnquiryNext(){return <PageMasthead eyebrow="Continue the conversation" title={<>Let’s talk<br /><em>about your idea.</em></>} description="This page does not confirm a booking or a sent enquiry. Contact Kartik directly to discuss availability and your shoot."><a className="studio-button studio-button--gold" href={siteConfig.contact.phoneHref}>Call Kartik</a><Link href="/book" className="studio-text-link">Prepare an enquiry</Link></PageMasthead>;}

