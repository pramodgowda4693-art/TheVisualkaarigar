"use client";
export default function ErrorPage({reset}:{error:Error;reset:()=>void}){return <section className="editorial-masthead site-shell"><p className="studio-kicker">A momentary interruption</p><h1 className="studio-title">Let’s try <em>that again.</em></h1><p>This part of the site couldn’t load. Please try again.</p><div><button className="studio-button studio-button--gold" onClick={reset}>Try again</button></div></section>;}

