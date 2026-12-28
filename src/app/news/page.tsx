import type { Metadata } from "next";
import Link from "next/link";
import { PageTop, Shot } from "@/components/ui";
import { news } from "@/data/news";

export const metadata: Metadata = { title: "News & Events", description: "Health camps, awareness days and events at Aswini College of Nursing, Guntur.", alternates: { canonical: "/news" } };

export default function News() {
  return (
    <>
      <PageTop crumb={[{ label: "News & Events" }]} title="News and Events" text="Health camps, awareness days and academic events at the college." photo="community/yoga-crowd" focus="50% 60%" />
      <section className="news-list"><div className="wrap"><ul>{news.map((n) => (
        <li key={n.slug}><Link href={`/news/${n.slug}`}><Shot slug={n.photos[0]} sizes="(max-width: 899px) 100vw, 56vw" /><div><small>{n.when}</small><h2>{n.title}</h2><p>{n.line}</p></div></Link></li>
      ))}</ul></div></section>
    </>
  );
}
