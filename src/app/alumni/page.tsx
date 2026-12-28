import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Heading, PageTop, Shot } from "@/components/ui";

export const metadata: Metadata = { title: "Alumni", description: "Former students of Aswini College of Nursing: tell us where you are working and stay in touch.", alternates: { canonical: "/alumni" } };

export default function Alumni() {
  return (
    <>
      <PageTop section="study" crumb={[{ label: "Alumni" }]} title="Alumni" text="The college values its lasting connection with every nurse who trained here." photo="life/sports-ground" focus="50% 60%" />
      <section className="section"><div className="wrap split">
        <div><Heading text="Send a few lines with your batch year and where you work now. Your experience can guide the students who follow you.">Stay connected with Aswini</Heading><Shot slug="life/teachers" sizes="(max-width: 899px) 100vw, 45vw" /></div>
        <div data-reveal><EnquiryForm kind="alumni" /></div>
      </div></section>
    </>
  );
}
