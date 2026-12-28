import type { Metadata } from "next";
import { Heading, PageTop } from "@/components/ui";

export const metadata: Metadata = { title: "Rules & Regulations", description: "Leave, discipline and uniform rules for students of Aswini College of Nursing, Guntur.", alternates: { canonical: "/rules" } };

const leave = [
  { days: 30, name: "Annual vacation", text: "One month of leave a year, arranged at the convenience of the institute." },
  { days: 10, name: "Sick leave", text: "Ten days a year on medical grounds, certified by a doctor. Any leave beyond this is made up after each year." },
  { days: 10, name: "Preparatory holidays", text: "Study days before examinations. Students are expected to stay in the hostel and prepare." },
];

export default function Rules() {
  return (
    <>
      <PageTop section="college" crumb={[{ label: "Rules & Regulations" }]} title="Rules and Regulations" text="Leave, conduct and uniform requirements for all students." photo="learning/classroom-rows" focus="50% 55%" />
      <section className="section cream"><div className="wrap"><Heading>Vacation and leave</Heading><ul className="leave">{leave.map((l) => <li key={l.name} data-reveal><b>{l.days}<small>days</small></b><h3>{l.name}</h3><p>{l.text}</p></li>)}</ul></div></section>
      <section className="section"><div className="wrap split">
        <Heading>Student conduct</Heading>
        <dl className="know" data-reveal>
          <div><dt>Discipline</dt><dd>The institution expects a high degree of discipline from every student.</dd></div>
          <div><dt>Zero tolerance</dt><dd>Students found guilty of provoking, instigating, leading or taking part in illegal activities, ragging, strikes or boycotting classes will be summarily dismissed.</dd></div>
          <div><dt>Uniform</dt><dd>Students wear the uniform prescribed by the institution.</dd></div>
        </dl>
      </div></section>
    </>
  );
}
