import type { Metadata } from "next";
import { Photo } from "@/components/Photo";
import { ApplyBand, Heading, PageTop } from "@/components/ui";

export const metadata: Metadata = { title: "Approvals & Affiliations", description: "Aswini College of Nursing is affiliated with Dr. NTR University of Health Sciences and approved by the Indian Nursing Council and the state nursing council.", alternates: { canonical: "/affiliations" } };

const bodies = [
  { role: "Affiliated with", name: "Dr. NTR University of Health Sciences", place: "Vijayawada", mark: "marks/ntruhs" },
  { role: "Approved by", name: "Indian Nursing Council", place: "New Delhi", mark: "marks/inc" },
  { role: "Approved by", name: "Andhra Pradesh Nurses and Midwives Council", place: "Vijayawada", mark: "marks/apnmc" },
];

export default function Affiliations() {
  return (
    <>
      <PageTop section="college" crumb={[{ label: "Affiliations" }]} title="Approvals and Affiliations" text="The university and councils that recognise our nursing programme." photo="learning/in-whites" focus="50% 25%" />
      <section className="section"><div className="wrap"><Heading>Recognition</Heading><ul className="bodies">{bodies.map((b) => (
        <li key={b.name} data-reveal><small>{b.role}</small><div><h3>{b.name}</h3><p>{b.place}</p></div>{b.mark && <Photo slug={b.mark} sizes="140px" />}</li>
      ))}</ul></div></section>
      <section className="section cream"><div className="wrap split">
        <Heading>What this means for students</Heading>
        <div className="prose" data-reveal><p>Our curriculum meets the standards set for nursing education, so graduates are prepared for careers in healthcare.</p><p>Our partnerships also give students access to a range of clinical placements, learning resources and professional contacts.</p></div>
      </div></section>
      <ApplyBand />
    </>
  );
}
