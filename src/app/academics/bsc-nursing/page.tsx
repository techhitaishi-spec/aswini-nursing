import type { Metadata } from "next";
import { ApplyBand, Button, Heading, PageTop, Shot } from "@/components/ui";

export const metadata: Metadata = { title: "BSc Nursing", description: "BSc Nursing at Aswini College of Nursing, Guntur: anatomy, physiology, pharmacology and patient care with hands-on clinical training.", alternates: { canonical: "/academics/bsc-nursing" } };

const learn = [
  { name: "Anatomy", text: "The structure of the human body and its organ systems.", photo: "learning/midwifery-models" },
  { name: "Physiology", text: "How the healthy body works, and the signs that it is not.", photo: "learning/class-from-the-back" },
  { name: "Pharmacology", text: "The action of medicines and their safe administration.", photo: "learning/seminar" },
  { name: "Patient care", text: "Observation, hygiene, comfort and compassionate communication.", photo: "learning/midwifery-demo" },
];
const path = [
  { title: "Theory", text: "The science behind each procedure is taught in the classroom." },
  { title: "Demonstration", text: "Faculty demonstrate the procedure on a model or a practice bed." },
  { title: "Laboratory practice", text: "Students repeat it in the lab under direct supervision." },
  { title: "Clinical training", text: "Students apply it in hospitals, clinics and the community." },
];

export default function Course() {
  return (
    <>
      <PageTop section="study" crumb={[{ label: "Academics" }, { label: "BSc Nursing" }]} title="BSc Nursing" text="Bachelor of Science in Nursing, affiliated with Dr. NTR University of Health Sciences." photo="campus/nursing-lab" focus="50% 60%" />
      <section className="section"><div className="wrap split">
        <div><Heading>Programme overview</Heading></div>
        <div className="prose" data-reveal><p>The curriculum blends classroom instruction with hands-on clinical training. Students gain real experience in hospitals, clinics and other healthcare settings.</p><p>By the end you are equipped to give compassionate, evidence-based care, and to meet the demands of modern healthcare with confidence.</p></div>
      </div></section>
      <section className="section cream"><div className="wrap">
        <Heading>Areas of study</Heading>
        <ul className="learn">{learn.map((l, i) => <li key={l.name}><Shot slug={l.photo} sizes="(max-width: 699px) 100vw, (max-width: 1099px) 50vw, 25vw" delay={i * 90} /><h3>{l.name}</h3><p>{l.text}</p></li>)}</ul>
      </div></section>
      <section className="section green"><div className="wrap">
        <Heading>How clinical skills are taught</Heading>
        <ol className="path" data-reveal>{path.map((p) => <li key={p.title}><h3>{p.title}</h3><p>{p.text}</p></li>)}</ol>
      </div></section>
      <section className="section"><div className="wrap split split-mid">
        <Heading text="The nursing programme is affiliated with Dr. NTR University of Health Sciences, Vijayawada, and approved by the Indian Nursing Council and the state nursing council.">Affiliation and approval</Heading>
        <div className="row" data-reveal><Button href="/affiliations" tone="green">See our approvals</Button><Button href="/placements" tone="line">Placements</Button></div>
      </div></section>
      <ApplyBand />
    </>
  );
}
