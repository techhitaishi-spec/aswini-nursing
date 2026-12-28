import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { PageTop, Shot } from "@/components/ui";
import { getStory, news } from "@/data/news";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => news.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const story = getStory((await params).slug);
  return story ? { title: story.title, description: story.line, alternates: { canonical: `/news/${story.slug}` } } : {};
}

export default async function StoryPage({ params }: Props) {
  const story = getStory((await params).slug);
  if (!story) notFound();
  const next = news[(news.indexOf(story) + 1) % news.length];
  return (
    <>
      <PageTop crumb={[{ label: "News & Events", href: "/news" }, { label: story.title }]} title={story.title} text={story.when} photo={story.photos[story.photos.length > 1 ? 1 : 0]} />
      <article className="story"><div className="wrap">
        <Shot slug={story.photos[0]} sizes="(max-width: 1320px) 100vw, 1240px" priority className="story-main" />
        <div className="prose story-text"><p className="story-line">{story.line}</p>{story.text.map((t) => <p key={t}>{t}</p>)}</div>
        {story.list && <ol className="goals">{story.list.map((g) => <li key={g.title} data-reveal><h2>{g.title}</h2><p>{g.text}</p></li>)}</ol>}
        {story.photos.length > 1 && <div className="story-photos">{story.photos.slice(1).map((p, i) => <Shot key={p} slug={p} sizes="(max-width: 899px) 100vw, 50vw" delay={i * 90} />)}</div>}
      </div></article>
      <nav className="story-next cream" aria-label="Next story"><div className="wrap"><Link href={`/news/${next.slug}`}><small>Next story</small><b>{next.title}</b><Icon name="arrow" size={34} /></Link></div></nav>
    </>
  );
}
