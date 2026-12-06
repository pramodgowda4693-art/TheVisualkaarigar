import {Suspense} from "react";
import type {Metadata} from "next";
import {PageMasthead} from "@/components/layout/PageMasthead";
import {BookingEnquiry} from "@/components/forms/BookingEnquiry";
import {siteConfig} from "@/content/site";
export const metadata:Metadata={title:"Plan Your Shoot",description:"Prepare a photography or film enquiry and discuss your project directly with TVK lead creative Kartik Shigli.",alternates:{canonical:"/book"}};
export default function BookingPage(){return <><PageMasthead eyebrow="Plan your shoot" title={<>Your next story<br /><em>starts here.</em></>} description="Share your idea, date and location. Then connect directly with Kartik to discuss availability and a custom quote."><a className="studio-button studio-button--gold" href={siteConfig.contact.phoneHref}>Call {siteConfig.contact.displayPhone}</a><a className="studio-text-link" href={siteConfig.social.instagram} target="_blank" rel="noreferrer">Talk on Instagram</a></PageMasthead><section className="booking-shell studio-section site-shell"><Suspense fallback={<p>Preparing your enquiry…</p>}><BookingEnquiry/></Suspense></section></>;}

