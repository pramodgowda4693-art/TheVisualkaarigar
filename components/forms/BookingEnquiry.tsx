"use client";
import { useSearchParams } from "next/navigation";
import { ContactForm, enquiryServices } from "./ContactForm";
import { getProjectBySlug } from "@/content/projects";

export function BookingEnquiry() {
  const query = useSearchParams();
  const requested = query.get("service") ?? "";
  const project = getProjectBySlug(query.get("project") ?? "");
  const service = enquiryServices.some(item => item.slug === requested) ? requested : "";
  return <ContactForm key={`${service}:${project?.slug ?? ""}`} initialService={service} project={project?.published ? project.title : undefined} />;
}

