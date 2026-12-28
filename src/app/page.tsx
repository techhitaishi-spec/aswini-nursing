import type { Metadata } from "next";
import Link from "next/link";
import { HeroPhotos } from "@/components/HeroPhotos";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { ApplyBand, Button, Heading, Shot, vars } from "@/components/ui";
import { news } from "@/data/news";
import { rooms } from "@/data/rooms";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const hero = [
  { name: "Nursing students in uniform", slug: "learning/in-whites", focus: "64% 30%" },
  { name: "The college building", slug: "campus/college-building", focus: "60% 50%" },
  { name: "A demonstration in the nursing lab", slug: "learning/midwifery-demo", focus: "60% 42%" },
  { name: "Students at a community health programme", slug: "community/health-programme", focus: "50% 40%" },
];
const quick = [
  { label: "BSc Nursing", text: "The degree programme", href: "/academics/bsc-nursing" },
  { label: "Admission criteria", text: "Who can apply", href: "/admissions" },
  { label: "Placements", text: "Our recruiters", href: "/placements" },
  { label: "Results", text: "Distinctions, 2023‑24", href: "/results" },
];
const facts = [
  ["Degree", "Bachelor of Science in Nursing"], ["University", "Dr. NTR University of Health Sciences, Vijayawada"],
  ["Approved by", "Indian Nursing Council and the state nursing council"], ["Qualification", "10 + 2 with Science and English, 45% aggregate"], ["Admission", "Once a year"],
];
const notices = [
  { label: "Distinctions in the academic year 2023‑24", kind: "PDF", href: "/files/distinctions-2023-24.pdf" },
  { label: "Campus placement by Asian Heart Institute, Mumbai", kind: "PDF", href: "/files/asian-heart-institute-campus-placement.pdf" },
  { label: "Admission criteria for BSc Nursing", kind: "Page", href: "/admissions" },
  { label: "Anti-ragging policy and complaint numbers", kind: "Page", href: "/infrastructure#anti-ragging" },
  { label: "Leave, discipline and uniform rules", kind: "Page", href: "/rules" },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <HeroPhotos photos={hero.map((h, i) => ({ name: h.name, photo: <Photo slug={h.slug} focus={h.focus} priority={i === 0} sizes="(max-width: 899px) 220vw, 100vw" /> }))} />
        <div className="wrap hero-in">
          <h1><span className="sr">Trained in science, trusted in care</span><span aria-hidden="true"><span className="line"><span>Trained in science,</span></span><span className="line"><span>trusted in care</span></span></span></h1>
          <p>Aswini College of Nursing, Guntur, prepares nurses through sound theory, supervised practice and service to the community.</p>
          <div className="row"><Button href="/admissions">Apply for admission</Button><Button href="/academics/bsc-nursing" tone="line">Explore the programme</Button></div>
        </div>
      </section>
      <nav className="quick" aria-label="Quick links"><ul className="wrap">{quick.map((q) => <li key={q.href}><Link href={q.href}><span><b>{q.label}</b><small>{q.text}</small></span><Icon name="arrow" size={20} /></Link></li>)}</ul></nav>

      <section className="section"><div className="wrap welcome">
        <div>
          <Heading>Welcome to Aswini College of Nursing</Heading>
          <div className="prose" data-reveal>
            <p>We are committed to developing the next generation of nursing professionals who will make a difference in the lives of patients and communities.</p>
            <p>Our curriculum combines theoretical knowledge with hands-on clinical experience. A supportive learning environment encourages critical thinking, leadership and compassionate care.</p>
            <Button href="/about" tone="green">About the college</Button>
          </div>
        </div>
        <Shot slug="campus/college-building" sizes="(max-width: 899px) 100vw, 50vw" focus="50% 50%" caption="The college building, Mangaldas Nagar, Guntur" />
      </div></section>

      <section className="section cream"><div className="wrap programme">
        <Shot slug="learning/midwifery-demo" sizes="(max-width: 899px) 100vw, 46vw" focus="55% 50%" />
        <div>
          <Heading text="Classroom science, laboratory practice and clinical training in hospitals, clinics and other healthcare settings.">Bachelor of Science in Nursing</Heading>
          <dl className="facts" data-reveal>{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <div className="row"><Button href="/academics/bsc-nursing" tone="green">Programme details</Button></div>
        </div>
      </div></section>

      <section className="section message green"><div className="wrap">
        <Shot slug="people/secretary" sizes="(max-width: 899px) 70vw, 26vw" />
        <div data-reveal><h2>From the Secretary and Correspondent</h2><blockquote>We strive not just to teach but to transform, nurturing students into capable, compassionate and committed individuals.</blockquote><Button href="/administration#secretary" tone="line">Read the full message</Button></div>
      </div></section>

      <section className="section"><div className="wrap bulletin">
        <div>
          <Heading>News and events</Heading>
          <ul className="bulletin-news">{news.slice(0, 4).map((n, i) => <li key={n.slug} data-reveal style={vars({ "--d": `${(i % 2) * 90}ms` })}><Link href={`/news/${n.slug}`}><span className="frame"><Photo slug={n.photos[0]} sizes="(max-width: 699px) 100vw, 32vw" /></span><small>{n.when}</small><h3>{n.title}</h3></Link></li>)}</ul>
          <Button href="/news" tone="green">All news and events</Button>
        </div>
        <aside className="notices-box" aria-labelledby="notices"><h2 id="notices">Notices</h2><ul>{notices.map((n) => <li key={n.href}><a href={n.href} {...(n.kind === "PDF" ? { target: "_blank", rel: "noreferrer" } : {})}><span>{n.label}</span><small>{n.kind}</small></a></li>)}</ul></aside>
      </div></section>

      <section className="section cream"><div className="wrap">
        <Heading text="Spaces for study, clinical practice and student life.">Campus and facilities</Heading>
        <ul className="spaces">{rooms.map((r, i) => <li key={r.id} data-reveal style={vars({ "--d": `${(i % 4) * 70}ms` })}><Link href={`/infrastructure#${r.id}`}><Photo slug={r.photos[0]} sizes="(max-width: 699px) 100vw, 50vw" /><b>{r.name}</b></Link></li>)}</ul>
      </div></section>

      <section className="section"><div className="wrap careers">
        <div><Heading text="Leading hospitals recruit from our campus, and visit to meet our students in person.">Placements and careers</Heading><Button href="/placements" tone="green">View placements</Button></div>
        <ul>{[["placements/asian-heart-institute", "Asian Heart Institute", "Mumbai"], ["placements/fernandez-hospital", "Fernandez Hospital", "Hyderabad"]].map(([slug, name, city], i) => <li key={slug}><Shot slug={slug} sizes="(max-width: 899px) 50vw, 28vw" delay={i * 110} /><h3>{name}</h3><p>{city}</p></li>)}</ul>
      </div></section>
      <ApplyBand />
    </>
  );
}
