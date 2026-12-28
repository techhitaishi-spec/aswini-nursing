import type { Metadata } from "next";
import { ApplyBand, Button, Heading, PageTop, Shot } from "@/components/ui";
import { rooms } from "@/data/rooms";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Infrastructure", description: "Library, nursing labs, classrooms, computer lab, hostel, canteen and conference hall at Aswini College of Nursing, Guntur.", alternates: { canonical: "/infrastructure" } };

export default function Infrastructure() {
  return (
    <>
      <PageTop section="college" crumb={[{ label: "Infrastructure" }]} title="Infrastructure" text="Facilities for study, clinical practice and student life." photo="campus/library" focus="50% 60%" />
      <nav className="jump wrap" aria-label="Facilities on this page"><ul>{rooms.map((r) => <li key={r.id}><a href={`#${r.id}`}>{r.name}</a></li>)}<li><a href="#anti-ragging">Anti-ragging cell</a></li></ul></nav>
      {rooms.map((r, i) => (
        <section key={r.id} id={r.id} className={`room ${i % 2 ? "room-flip" : ""}`}><div className="wrap">
          <div className="room-text"><Heading>{r.name}</Heading><div className="prose" data-reveal>{r.text.map((t) => <p key={t}>{t}</p>)}</div></div>
          <div className={`room-photos n-${Math.min(r.photos.length, 4)}`}>{r.photos.map((p, k) => <Shot key={p} slug={p} sizes={k ? "(max-width: 899px) 50vw, 28vw" : "(max-width: 899px) 100vw, 58vw"} delay={k * 90} />)}</div>
        </div></section>
      ))}
      <section className="section green ragging" id="anti-ragging"><div className="wrap">
        <div><Heading text="Ragging of juniors is strictly forbidden. It is banned by law and can lead to criminal proceedings.">Anti-ragging cell</Heading>
          <div className="prose" data-reveal><p>We follow a zero-tolerance policy. Every student signs a declaration at registration. Strict disciplinary action follows any ragging, and can include temporary suspension or permanent expulsion.</p><p>An anti-ragging committee works for the welfare of all students, especially freshers, and faculty members are assigned to look after the whole student body.</p></div>
          <div className="row"><Button href={site.phone.href} icon="phone">Report on {site.phone.label}</Button></div></div>
        <div className="notices">{["notices/dont-rag", "notices/no-to-ragging", "notices/hands-up"].map((n, i) => <Shot key={n} slug={n} sizes="(max-width: 899px) 90vw, 30vw" delay={i * 110} />)}</div>
      </div></section>
      <ApplyBand />
    </>
  );
}
