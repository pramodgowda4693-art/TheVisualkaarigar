import { pageMetadata } from "@/lib/seo";
import {PageMasthead} from "@/components/layout/PageMasthead";
import {BookingEnquiry} from "@/components/forms/BookingEnquiry";
import {siteConfig} from "@/content/site";
export const metadata = pageMetadata({"title":"Plan Your Shoot","description":"Prepare a photography or film enquiry and discuss your project directly with TVK lead creative Kartik Shigli.","path":"/book"});
export default function BookingPage(){return <><PageMasthead eyebrow="Plan your shoot" title={<>Your next story<br /><em>starts here.</em></>} description="Share your idea, date and location. Then connect directly with Kartik to discuss availability and a custom quote."><a className="studio-button studio-button--gold" href={siteConfig.contact.phoneHref}>Call {siteConfig.contact.displayPhone}</a><a className="studio-text-link" href={siteConfig.social.instagram} target="_blank" rel="noreferrer">Talk on Instagram</a></PageMasthead><section id="enquiry" tabIndex={-1} className="booking-shell studio-section site-shell"><BookingEnquiry /></section></>;}

