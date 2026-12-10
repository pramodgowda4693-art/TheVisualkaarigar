import { pageMetadata } from "@/lib/seo";
import {PageMasthead} from "@/components/layout/PageMasthead";
import {ContactForm} from "@/components/forms/ContactForm";
import {FAQPreview} from "@/components/home/FAQPreview";
import {siteConfig} from "@/content/site";
export const metadata = pageMetadata({"title":"Contact Kartik Shigli","description":"Plan your next shoot with TVK. Call Kartik Shigli on +91 63638 52527 or find @thevisualkaarigar.in on Instagram.","path":"/contact"});
export default function ContactPage(){return <><PageMasthead eyebrow="A conversation is a good beginning" title={<>Let’s make something<br /><em>worth remembering.</em></>} description="A brand, a celebration, a feeling you want to keep. We’d love to hear about it."/><section className="contact-layout site-shell studio-section"><aside className="contact-details"><p className="studio-kicker">Talk to our Lead Creative</p><h2>{siteConfig.contact.leadCreative}</h2><p>The Visual Kaarigar</p><a className="contact-phone" href={siteConfig.contact.phoneHref}>{siteConfig.contact.displayPhone}</a><a href={siteConfig.social.instagram} target="_blank" rel="noreferrer">@{siteConfig.social.instagramHandle}</a><div className="studio-actions"><a href={siteConfig.contact.phoneHref} className="studio-button studio-button--gold">Call Kartik</a><a href={siteConfig.social.instagram} className="studio-text-link" target="_blank" rel="noreferrer">Message on Instagram</a></div></aside><ContactForm/></section><FAQPreview/></>;}

