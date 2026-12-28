import type { Metadata } from "next";
import { ApplyBand, Button, Heading, PageTop, Shot } from "@/components/ui";

export const metadata: Metadata = { title: "About Aswini", description: "Aswini College of Nursing, Guntur: our mission, our vision and the founder behind the college.", alternates: { canonical: "/about" } };

export default function About() {
  return (
    <>
      <PageTop section="college" crumb={[{ label: "About Us" }]} title="About Aswini" text="A college of nursing in Guntur, dedicated to excellence in nursing education." photo="campus/college-building" focus="50% 45%" />
      <section className="section"><div className="wrap split">
        <div><Heading>An institution devoted to nursing education</Heading></div>
        <div className="prose" data-reveal>
          <p>Our programme combines theoretical knowledge with hands-on clinical experience. The curriculum is designed to give students the skills they need in today’s healthcare environment.</p>
          <p>With good facilities, experienced faculty and strong partnerships with healthcare institutions, our graduates leave well prepared for their careers. The learning environment encourages critical thinking, leadership and compassionate care.</p>
          <Button href="/infrastructure" tone="green">See the campus</Button>
        </div>
      </div></section>
      <section className="section cream aims"><div className="wrap">
        <article data-reveal><h2>Our mission</h2><p>To empower and educate future nurses through a comprehensive curriculum that emphasises clinical excellence, critical thinking and ethical practice. We are dedicated to a diverse and inclusive environment that promotes lifelong learning, community engagement and better health outcomes for all.</p></article>
        <Shot slug="learning/class-in-session" sizes="(max-width: 899px) 100vw, 50vw" />
        <Shot slug="community/health-programme" sizes="(max-width: 899px) 100vw, 50vw" focus="45% 50%" />
        <article data-reveal><h2>Our vision</h2><p>A world where every community has access to skilled, empathetic and culturally competent nurses, dedicated to improving health and promoting wellbeing. We work towards it through excellence in education, compassionate care and innovative practice.</p></article>
      </div></section>
      <section className="section"><div className="wrap founder">
        <Shot slug="people/founder" sizes="(max-width: 899px) 70vw, 32vw" caption="Late Ln. B. R. Prasad, founder" />
        <div><Heading>Our founder</Heading>
          <div className="prose" data-reveal><p>Late Ln. B. R. Prasad started his working life as an ITI diesel mechanic. He went on to set up his own Indian ITI, then an Asian ITI, and then a nursing institute that grew into a respected educational institution.</p><p>He was an active member of the Lions Club and served as its Vice Governor-elect. He believed that educating people is how a nation is built, and the college carries that belief forward.</p><Button href="/administration" tone="green">Read the messages</Button></div></div>
      </div></section>
      <ApplyBand />
    </>
  );
}
