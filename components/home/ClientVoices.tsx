import { testimonials } from "@/content/testimonials";
export function ClientVoices() {
  const approved = testimonials.filter(item => item.approved);
  if (!approved.length) return null;
  return <section className="studio-section site-shell" aria-label="Client voices"><p className="studio-kicker">In their words</p>{approved.map(item => <figure className="client-quote" key={item.id}><blockquote>{item.content}</blockquote><figcaption>{item.author}{item.role && ` · ${item.role}`}</figcaption></figure>)}</section>;
}

