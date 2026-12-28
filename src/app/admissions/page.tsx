import type { Metadata } from "next";
import { Eligibility } from "@/components/Eligibility";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Icon } from "@/components/Icon";
import { Heading, PageTop } from "@/components/ui";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Admissions", description: "Admission criteria for BSc Nursing at Aswini College of Nursing, Guntur: age, marks, subjects and how to apply.", alternates: { canonical: "/admissions" } };

export default function Admissions() {
  return (
    <>
      <PageTop section="study" crumb={[{ label: "Admissions" }]} title="Admissions" text="Eligibility and admission to the BSc Nursing programme." photo="learning/class-in-session" focus="50% 50%" />
      <section className="section"><div className="wrap"><Heading text="Tick each condition you meet to check your eligibility.">Admission criteria for BSc Nursing</Heading><Eligibility /></div></section>
      <section className="section cream"><div className="wrap split">
        <Heading>Before you apply</Heading>
        <dl className="know" data-reveal>
          <div><dt>Merit seats</dt><dd>You need to qualify in the state entrance test (EMSET) for a merit seat.</dd></div>
          <div><dt>Admission</dt><dd>Students are admitted once in a year.</dd></div>
          <div><dt>Boards accepted</dt><dd>AISSCE, CBSE, ICSE, SSCE, HSCE or an equivalent board. Science students of the National Institute of Open Schooling with 45% marks can apply too.</dd></div>
          <div><dt>Subjects</dt><dd>Physics, chemistry and biology, with English Core or English Elective.</dd></div>
        </dl>
      </div></section>
      <section className="section" id="enquiry"><div className="wrap split">
        <div><Heading text="Leave your details and the college office will guide you on seats, documents and dates.">Admission enquiry</Heading><ul className="lines" data-reveal><li><a href={site.phone.href}><Icon name="phone" />{site.phone.label}</a></li><li><a href={`mailto:${site.email}`}><Icon name="mail" />{site.email}</a></li></ul></div>
        <div data-reveal><EnquiryForm kind="admission" /></div>
      </div></section>
    </>
  );
}
