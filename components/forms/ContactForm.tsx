"use client";
import {useEffect, useRef, useState} from "react";
import Link from "next/link";
import {z} from "zod";
import {services} from "@/content/services";
import {siteConfig} from "@/content/site";
import {recordEvent} from "@/lib/analytics";
export const enquiryServices = [{ slug: "stories", title: "Stories (portraits or celebrations)" }, ...services];
const netlifyFormsEnabled = process.env.NEXT_PUBLIC_NETLIFY_FORMS_ENABLED === "true";
const coverageOptions = ["Photography", "Cinematography", "Photography and cinematography", "Help me decide"] as const;
const schema=z.object({
  name:z.string().trim().min(2,"Please enter your name.").max(100),
  email:z.string().trim().email("Please enter a valid email.").or(z.literal("")),
  phone:z.string().trim().refine(v=>!v || (/^\+?[\d\s()-]+$/.test(v) && v.replace(/\D/g, "").length >= 10 && v.replace(/\D/g, "").length <= 15),"Please check the phone number."),
  service:z.string().refine(v=>enquiryServices.some(s=>s.slug===v)||v==="other","Choose a service."),
  coverage:z.string().refine(v=>coverageOptions.some(option=>option===v),"Choose the coverage you’re looking for."),
  date:z.string(),location:z.string().trim().max(200),budget:z.string().trim().max(100),
  message:z.string().trim().min(10,"Please add a little more detail (at least 10 characters).").max(3000),
  consent:z.boolean().refine(v=>v,"Please confirm before continuing with your enquiry."),
  website:z.string().max(0)
}).refine(v=>!!v.email||!!v.phone,{message:"Add an email or phone number for a reply.",path:["phone"]});
type Data=z.infer<typeof schema>;
export function ContactForm({initialService="",project,callback=false}:{initialService?:string;project?:string;callback?:boolean}){
  const [data,setData]=useState<Data>({name:"",email:"",phone:"",service:initialService,coverage:"",date:"",location:"",budget:"",message:"",consent:false,website:""});
  const [errors,setErrors]=useState<Record<string,string>>({});
  const [draft,setDraft]=useState("");
  const [sending,setSending]=useState(false);
  const [ready,setReady]=useState(false);
  const [accepted,setAccepted]=useState(false);
  const [sendError,setSendError]=useState("");
  const [copyState,setCopyState]=useState<"idle"|"copying"|"copied"|"manual">("idle");
  const inFlight=useRef(false);
  const summary=useRef<HTMLDivElement>(null);
  const result=useRef<HTMLTextAreaElement>(null);
  const serviceEdited=useRef(false);
  useEffect(()=>setReady(true),[]);
  useEffect(()=>{
    if(!serviceEdited.current)setData(current=>({...current,service:initialService}));
  },[initialService]);
  const field=(key:keyof Data,value:string|boolean)=>{
    if(key==="service")serviceEdited.current=true;
    setData(d=>({...d,[key]:value}));
  };
  const submit=async(event:React.FormEvent<HTMLFormElement>)=>{
    event.preventDefault();
    if(inFlight.current)return;
    const submitter=(event.nativeEvent as SubmitEvent).submitter;
    const sendOnline=netlifyFormsEnabled && !(submitter instanceof HTMLButtonElement && submitter.value==="prepare");
    const parsed=schema.safeParse(data);
    if (callback && !data.phone.trim()) {
      setErrors({ phone: "Add a phone number so Kartik can call you." });
      document.getElementById("enquiry-phone")?.focus();
      return;
    }
    if(!parsed.success){const next:Record<string,string>={};parsed.error.issues.forEach(i=>{next[String(i.path[0])]=i.message;});setErrors(next);requestAnimationFrame(()=>document.getElementById(`enquiry-${Object.keys(next)[0]}`)?.focus());return;}
    setErrors({});
    setSendError("");
    const d=parsed.data, service=enquiryServices.find(s=>s.slug===d.service)?.title??"A custom shoot";
    const message = callback ? "Please call me to discuss this shoot.\n" + d.message : d.message;
    if(sendOnline){
      inFlight.current=true;
      setSending(true);
      const body=new URLSearchParams({
        "form-name":"tvk-enquiry",name:d.name,email:d.email,phone:d.phone,service,coverage:d.coverage,
        date:d.date,location:d.location,budget:d.budget,message,consent:"Yes",website:d.website,project:project??"",
      });
      try{
        const response=await fetch("/enquiry-form.html",{
          method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body,
          signal:AbortSignal.timeout(15000),
        });
        if(!response.ok || (await response.text()).includes('name="tvk-form-definition"')){
          throw new Error("Enquiry not accepted");
        }
        setAccepted(true);
        recordEvent("enquiry_submitted");
        requestAnimationFrame(()=>summary.current?.focus());
      }catch{
        setSendError("We couldn’t confirm that your enquiry was received. You can prepare the same details for Instagram or call Kartik.");
      }finally{
        inFlight.current=false;
        setSending(false);
      }
      return;
    }
    setDraft([`Hi Kartik, I’m ${d.name}. I’d like to discuss ${service.toLowerCase()} with TVK.`,project&&`Project reference: ${project}`,`Coverage: ${d.coverage}`,d.date&&`Preferred date: ${d.date}`,d.location&&`Location: ${d.location}`,d.budget&&`Budget: ${d.budget}`,message,d.email&&`Email: ${d.email}`,d.phone&&`Phone: ${d.phone}`].filter(Boolean).join("\n\n"));
    recordEvent("enquiry_draft_prepared");
    setCopyState("idle");
    requestAnimationFrame(()=>summary.current?.focus());
  };
  const copy=async()=>{setCopyState("copying");try{await navigator.clipboard.writeText(draft);setCopyState("copied");}catch{setCopyState("manual");result.current?.focus();result.current?.select();}};
  if(accepted)return <div className="enquiry-form" ref={summary} tabIndex={-1}>
    <h2>Enquiry received.</h2>
    <p>Your details were submitted to TVK. Kartik will discuss availability and the next steps with you.</p>
    <a className="studio-text-link" href={siteConfig.contact.phoneHref}>Call Kartik</a>
  </div>;
  if(draft)return <div className="enquiry-form" ref={summary} tabIndex={-1}><p className="studio-kicker">Ready to share</p><h2>Your story, in a few words.</h2><p>Your enquiry is prepared. Copy it and send it to Kartik through Instagram, or call to discuss it. Nothing has been sent or booked yet.</p><label htmlFor="prepared-message">Your message</label><textarea id="prepared-message" readOnly value={draft} rows={10} ref={result}/><div className="studio-actions"><button type="button" className="studio-button studio-button--gold" onClick={copy} disabled={copyState==="copying"}>{copyState==="copied"?"Message copied":"Copy enquiry"}</button><a className="studio-button studio-button--outline" href={siteConfig.social.instagram} target="_blank" rel="noreferrer">Open Instagram</a></div><p role="status">{copyState==="copied"?"Copied. Paste this message into your conversation with @thevisualkaarigar.in.":copyState==="manual"?"Select and copy the message above, then paste it into Instagram.":""}</p><button className="studio-text-link" type="button" onClick={()=>setDraft("")}>Edit your enquiry</button></div>;
  return <form className="enquiry-form" onSubmit={submit} method="post" noValidate aria-busy={sending}>
    <p className="studio-kicker">{callback ? "Book a call" : "Make the first conversation easier"}</p>
    <h2>{callback ? "Request a call with Kartik." : "Tell us what you have in mind."}</h2>
    <p>{netlifyFormsEnabled ? "Send your shoot details to TVK or prepare a message to share on Instagram." : "Prepare a brief to share with Kartik. You’ll review and send it yourself on Instagram."}</p>
    <noscript><p>To enquire without the form, <a href={siteConfig.contact.phoneHref}>call Kartik</a> or <a href={siteConfig.social.instagram}>open Instagram</a>.</p></noscript>
    {project && <p>Project reference <strong>{project}</strong></p>}
    <div className="form-fields">{[
      ["name","Your name *","text","name"],["phone",callback ? "Phone number *" : "Phone number","tel","tel"],["email","Email address","email","email"],
    ].map(([key,label,type,autoComplete])=><div className="form-field" key={key}><label htmlFor={`enquiry-${key}`}>{label}</label><input id={`enquiry-${key}`} name={key} type={type} autoComplete={autoComplete} value={String(data[key as keyof Data])} onChange={e=>field(key as keyof Data,e.target.value)} required={key==="name" || (callback && key==="phone")} aria-invalid={!!errors[key]} aria-describedby={errors[key]?`${key}-error`:undefined}/>{errors[key]&&<p className="form-error" id={`${key}-error`}>{errors[key]}</p>}</div>)}
    <div className="form-field"><label htmlFor="enquiry-service">What are we creating? *</label><select id="enquiry-service" name="service" value={data.service} onChange={e=>field("service",e.target.value)} required aria-invalid={!!errors.service} aria-describedby={errors.service?"service-error":undefined}><option value="">Choose a service</option>{enquiryServices.map(s=><option key={s.slug} value={s.slug}>{s.title}</option>)}<option value="other">Something else / not sure yet</option></select>{errors.service&&<p id="service-error" className="form-error">{errors.service}</p>}</div>
    <div className="form-field">
      <label htmlFor="enquiry-coverage">Coverage *</label>
      <select id="enquiry-coverage" name="coverage" value={data.coverage} onChange={e=>field("coverage",e.target.value)} required aria-invalid={!!errors.coverage} aria-describedby={errors.coverage ? "coverage-error" : undefined}>
        <option value="">Choose photography or film</option>
        {coverageOptions.map(option => <option key={option}>{option}</option>)}
      </select>
      {errors.coverage && <p id="coverage-error" className="form-error">{errors.coverage}</p>}
    </div>
    {[["date","Preferred date","date"],["location","Location","text"],["budget","Budget, if known","text"]].map(([key,label,type])=><div className="form-field" key={key}><label htmlFor={`enquiry-${key}`}>{label}</label><input id={`enquiry-${key}`} name={key} type={type} value={String(data[key as keyof Data])} onChange={e=>field(key as keyof Data,e.target.value)} aria-invalid={!!errors[key]} aria-describedby={errors[key]?`${key}-error`:undefined}/>{errors[key]&&<p className="form-error" id={`${key}-error`}>{errors[key]}</p>}</div>)}</div>
    <div className="form-field"><label htmlFor="enquiry-message">{callback ? "What are you planning, and when can we call you? *" : "A little about your story *"}</label><textarea id="enquiry-message" rows={5} name="message" value={data.message} onChange={e=>field("message",e.target.value)} required aria-invalid={!!errors.message} aria-describedby={errors.message?"message-error":undefined}/>{errors.message&&<p className="form-error" id="message-error">{errors.message}</p>}</div>
    <input className="honeypot" aria-hidden="true" tabIndex={-1} autoComplete="off" name="website" value={data.website} onChange={e=>field("website",e.target.value)}/>
    <div className="form-consent"><input id="enquiry-consent" type="checkbox" checked={data.consent} onChange={e=>field("consent",e.target.checked)} required aria-invalid={!!errors.consent} aria-describedby={errors.consent?"consent-error":undefined}/><label htmlFor="enquiry-consent">I’m happy to share these details with TVK to discuss my enquiry. <Link href="/privacy">Privacy information</Link></label></div>{errors.consent&&<p className="form-error" id="consent-error">{errors.consent}</p>}
    {sendError && <p className="form-error" role="alert">{sendError}</p>}
    <div className="studio-actions enquiry-submit-actions">
      {netlifyFormsEnabled && <button className="studio-button studio-button--gold" type="submit" value="send" disabled={!ready || sending}>{sending?"Sending…":callback?"Request a call":"Send my enquiry"}</button>}
      <button className={`studio-button ${netlifyFormsEnabled?"studio-button--outline":"studio-button--gold"}`} type="submit" value="prepare" disabled={!ready || sending}>{netlifyFormsEnabled?"Prepare for Instagram":"Prepare my enquiry"}</button>
    </div>
    <p className="form-note">Prefer a conversation? <a href={siteConfig.contact.phoneHref}>Call Kartik on {siteConfig.contact.displayPhone}</a>.</p>
  </form>;
}

