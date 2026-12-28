import type { Metadata } from "next";
import { ApplyBand, Button, Heading, PageTop, Shot } from "@/components/ui";

export const metadata: Metadata = { title: "Results", description: "Distinction students of Aswini College of Nursing, Guntur, in the academic year 2023-24.", alternates: { canonical: "/results" } };

const distinctions = [["Ayina Saha", "people/ayina-saha"], ["Pawan Kalyan", "people/pawan-kalyan"], ["Sounsk Singh", "people/sounsk-singh"]];

export default function Results() {
  return (
    <>
      <PageTop section="study" crumb={[{ label: "Results" }]} title="Results" text="Academic achievement at Aswini College of Nursing." photo="learning/seminar" focus="50% 55%" />
      <section className="section results"><div className="wrap">
        <Heading text="The college congratulates the students who earned distinctions in the academic year 2023-24.">Distinctions, 2023-24</Heading>
        <ul className="stars">{distinctions.map(([name, slug], i) => <li key={name}><Shot slug={slug} sizes="(max-width: 699px) 100vw, 33vw" focus="50% 20%" delay={i * 130} /><h3>{name}</h3><p>Distinction, 2023-24</p></li>)}</ul>
        <Button href="/files/distinctions-2023-24.pdf" tone="green">Open the results file (PDF)</Button>
      </div></section>
      <section className="section cream"><div className="wrap split split-mid">
        <Heading text="For your own marks or certificates, contact the college office with your registration number.">Marks and certificates</Heading>
        <div className="row" data-reveal><Button href="/contact#message">Contact the office</Button></div>
      </div></section>
      <ApplyBand />
    </>
  );
}
