import type { Metadata } from "next";
import { ApplyBand, Button, Heading, PageTop, Shot } from "@/components/ui";

export const metadata: Metadata = { title: "Placements", description: "Campus placements at Aswini College of Nursing, Guntur. Recruiters include Asian Heart Institute, Mumbai and Fernandez Hospital, Hyderabad.", alternates: { canonical: "/placements" } };

const recruiters = [
  { name: "Asian Heart Institute", city: "Mumbai", photo: "placements/asian-heart-institute" },
  { name: "Fernandez Hospital", city: "Hyderabad", photo: "placements/fernandez-hospital" },
];

export default function Placements() {
  return (
    <>
      <PageTop section="study" crumb={[{ label: "Placements" }]} title="Placements" text="Hospitals visit the campus to meet and recruit our students." photo="placements/drive-class" focus="50% 62%" />
      <section className="section"><div className="wrap">
        <Heading>Our recruiters</Heading>
        <ul className="recruiters">{recruiters.map((r, i) => <li key={r.name}><Shot slug={r.photo} sizes="(max-width: 699px) 100vw, 50vw" delay={i * 140} /><h3>{r.name}</h3><p>{r.city}</p></li>)}</ul>
      </div></section>
      <section className="section cream"><div className="wrap drive">
        <div><Heading text="A team from Asian Heart Institute, Mumbai, came to our classroom to introduce the hospital, describe life on its wards and answer questions.">Campus placement by Asian Heart Institute</Heading><Button href="/files/asian-heart-institute-campus-placement.pdf" tone="green">Open the placement file (PDF)</Button></div>
        <div className="drive-photos"><Shot slug="placements/drive-speaker" sizes="(max-width: 899px) 100vw, 50vw" /><Shot slug="placements/drive-questions" sizes="(max-width: 899px) 100vw, 50vw" delay={140} /></div>
      </div></section>
      <section className="section"><div className="wrap split split-mid">
        <Heading text="If your hospital would like to meet our final-year students, write to the college office and we will arrange a date.">For recruiters</Heading>
        <div className="row" data-reveal><Button href="/contact#message">Plan a campus drive</Button></div>
      </div></section>
      <ApplyBand />
    </>
  );
}
