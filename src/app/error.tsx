"use client";
import { site } from "@/data/site";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return <section className="lost green"><div className="wrap"><h1>This page did not load</h1><p>Please try again. If it keeps happening, call {site.phone.label}.</p><button type="button" className="btn btn-gold" onClick={reset}><span>Try again</span></button></div></section>;
}
