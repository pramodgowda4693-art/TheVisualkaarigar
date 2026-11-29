"use client";
import {useSearchParams} from "next/navigation";
import {ContactForm} from "./ContactForm";
import {services} from "@/content/services";
export function BookingEnquiry(){const query=useSearchParams();const requested=query.get("service");return <ContactForm initialService={services.some(s=>s.slug===requested)?requested!:""}/>;}

