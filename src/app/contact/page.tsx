import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Button, Heading, PageTop } from "@/components/ui";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact Us", description: `Call, email or visit Aswini College of Nursing at ${site.address}.`, alternates: { canonical: "/contact" } };

export default function Contact() {
  return (
    <>
      <PageTop crumb={[{ label: "Contact Us" }]} title="Contact Us" text="Students, parents and hospitals are welcome to call, write or visit." photo="campus/college-building" focus="50% 40%" />
      <section className="reach"><div className="wrap"><dl data-reveal>
        <div><dt>Call</dt><dd><a href={site.phone.href}>{site.phone.label}</a></dd></div>
        <div><dt>Write</dt><dd><a href={`mailto:${site.email}`}>principalascon123<wbr />@gmail.com</a></dd></div>
        <div><dt>Visit</dt><dd><a href={site.map} target="_blank" rel="noreferrer">{site.address}</a></dd></div>
      </dl></div></section>
      <section className="section cream" id="message"><div className="wrap split">
        <div><Heading text="For students, parents, alumni and hospitals.">Send a message</Heading></div>
        <div data-reveal><EnquiryForm kind="contact" /></div>
      </div></section>
      <section className="map" aria-label="Map"><iframe src={site.mapEmbed} title="Map showing the college in Mangaldas Nagar, Guntur" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><div><Button href={site.map} icon="pin">Open in Google Maps</Button></div></section>
    </>
  );
}
