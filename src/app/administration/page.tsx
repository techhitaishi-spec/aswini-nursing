import type { Metadata } from "next";
import { ApplyBand, Heading, PageTop, Shot } from "@/components/ui";

export const metadata: Metadata = { title: "Administration", description: "Messages from the founder, the Secretary and Correspondent, and the Director of Aswini College of Nursing.", alternates: { canonical: "/administration" } };

export default function Administration() {
  return (
    <>
      <PageTop section="college" crumb={[{ label: "About Us", href: "/about" }, { label: "Administration" }]} title="Administration" text="Messages from the founder, the Secretary and Correspondent, and the Director." photo="life/teachers" focus="50% 40%" />
      <section className="section letter" id="founder"><div className="wrap">
        <Shot slug="people/founder" sizes="(max-width: 899px) 70vw, 30vw" caption="Late Ln. B. R. Prasad, founder" />
        <div><Heading>The founder’s message</Heading><div className="prose" data-reveal>
          <blockquote>A man who thinks of a week raises grass. A man who thinks of a year plants trees. A man who thinks of generations establishes educational institutions.</blockquote>
          <p>Every significant breakthrough, in any field, owes its birth to somebody who believed they could find it. For this institution, that somebody was Late Ln. B. R. Prasad, with undaunted belief and dedication.</p>
          <p>He had a simple beginning as an ITI diesel mechanic. He then established his own Indian ITI, followed by an Asian ITI, and stepped forward by starting the Aswini Nursing Institute and expanding it into a reputed educational institution.</p>
          <p>He was an active member of the Lions Club and its Vice Governor-elect. He was a philanthropist who believed that educating people is all about building a developed nation. Aswini carries his vision forward: quality education for every aspiring student.</p>
        </div></div>
      </div></section>
      <section className="section cream letter letter-flip" id="secretary"><div className="wrap">
        <Shot slug="people/secretary" sizes="(max-width: 899px) 70vw, 30vw" caption="Secretary and Correspondent" />
        <div><Heading>Message from the Secretary and Correspondent</Heading><div className="prose" data-reveal>
          <p>Our legacy speaks of a lasting commitment to quality education and to society. Each course is designed around what healthcare needs now, and is updated regularly to prepare students for a competitive global market.</p>
          <p>Aswini began with a humble vision and has grown into a nursing institution committed to the highest academic standards and to strong moral values. Students come to us from more than ten states across India.</p>
          <p>We are driven by a philosophy that blends modern education, forward-thinking vision and time-honoured values. We strive not just to teach but to transform, nurturing students into capable, compassionate and committed individuals.</p>
          <p>Every student leaves Aswini as a change-maker, ready to contribute to the growth of society and the progress of the nation.</p>
        </div></div>
      </div></section>
      <section className="section letter letter-solo" id="director"><div className="wrap">
        <div><Heading>Message from the Director</Heading><div className="prose" data-reveal>
          <p>Welcome to Aswini College of Nursing, where education is not just imparted but inspired. It is an honour to lead this institution, and to help nurture future healthcare professionals fills us with pride and responsibility.</p>
          <p>Our vision goes beyond academic achievement. We aim to build a strong foundation while giving our students a sense of joy, peace and purpose. True learning begins with happiness and passion.</p>
          <p>To make this real, we have brought together a highly qualified and dedicated faculty. Their guidance gives every student not just knowledge, but the confidence and character to thrive in the real world. Alongside academics, co-curricular activities help students discover their interests and develop life skills.</p>
          <p>Our commitment is clear: to empower students, guide them towards success, and prepare them to become compassionate, skilled and responsible professionals. We welcome you to be part of this journey.</p>
          <p className="signed">The Director, Aswini College of Nursing</p>
        </div></div>
      </div></section>
      <ApplyBand />
    </>
  );
}
