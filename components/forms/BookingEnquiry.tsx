"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ContactForm, enquiryServices } from "./ContactForm";
import { getProjectBySlug } from "@/content/projects";

type BookingReference = { service: string; project?: string };

function QueryReference({ onChange }: { onChange: (reference: BookingReference) => void }) {
  const query = useSearchParams();
  const requested = query.get("service") ?? "";
  const match = getProjectBySlug(query.get("project") ?? "");
  const service = enquiryServices.some(item => item.slug === requested) ? requested : "";
  const project = match?.published ? match.title : undefined;
  useEffect(() => onChange({ service, project }), [onChange, project, service]);
  return null;
}

export function BookingEnquiry() {
  const [reference, setReference] = useState<BookingReference>({ service: "" });
  return (
    <>
      <Suspense fallback={null}><QueryReference onChange={setReference} /></Suspense>
      <ContactForm initialService={reference.service} project={reference.project} />
    </>
  );
}
