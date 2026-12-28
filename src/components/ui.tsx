import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { sections } from "@/data/site";
import { Icon, type IconName } from "./Icon";
import { Photo } from "./Photo";
import { SectionNav } from "./SectionNav";

/** CSS custom properties without fighting the type checker. */
export const vars = (values: Record<string, string | number>) => values as CSSProperties;

export function Heading({ children, text, center }: { children: ReactNode; text?: string; center?: boolean }) {
  return (
    <div className={`heading ${center ? "is-center" : ""}`} data-reveal="heading">
      <h2>{children}</h2><i className="rule" aria-hidden="true" />
      {text && <p className="lead">{text}</p>}
    </div>
  );
}

export function Button({ href, children, tone = "gold", icon = "arrow" }: { href: string; children: ReactNode; tone?: "gold" | "green" | "line"; icon?: IconName }) {
  const body = <><span>{children}</span><Icon name={icon} size={18} /></>;
  if (!/^(https?:|tel:|mailto:|\/files\/)/.test(href)) return <Link className={`btn btn-${tone}`} href={href}>{body}</Link>;
  return <a className={`btn btn-${tone}`} href={href} {...(/^(http|\/files)/.test(href) ? { target: "_blank", rel: "noreferrer" } : {})}>{body}</a>;
}

/** A photo that settles gently into its frame as it comes into view. */
export function Shot({ slug, sizes, className = "", focus, caption, delay = 0, priority }: { slug: string; sizes: string; className?: string; focus?: string; caption?: string; delay?: number; priority?: boolean }) {
  return (
    <figure className={`shot ${className}`} data-reveal="photo" style={vars({ "--d": `${delay}ms` })}>
      <div><Photo slug={slug} sizes={sizes} focus={focus} priority={priority} /></div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** The banner at the top of every inner page: a college photograph, the page name, and links to related pages. */
export function PageTop({ title, text, photo, focus, crumb, section }: {
  title: string; text: string; photo: string; focus?: string; crumb: { label: string; href?: string }[]; section?: keyof typeof sections;
}) {
  return (
    <>
      <section className="banner">
        <div className="banner-photo"><Photo slug={photo} focus={focus} priority sizes="(max-width: 899px) 200vw, 100vw" alt="" /></div>
        <div className="wrap banner-in">
          <nav aria-label="Breadcrumb"><ol className="crumbs">
            <li><Link href="/">Home</Link></li>
            {crumb.map((c) => <li key={c.label}>{c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>)}
          </ol></nav>
          <h1><span>{title}</span></h1>
          <p>{text}</p>
        </div>
      </section>
      {section && <SectionNav items={sections[section]} />}
    </>
  );
}

export function ApplyBand() {
  return (
    <section className="apply green"><div className="wrap">
      <div data-reveal><h2>Admissions to BSc Nursing</h2><p>Speak to the college office about eligibility, seats, the hostel or a visit to the campus.</p></div>
      <div className="row" data-reveal style={vars({ "--d": "120ms" })}><Button href="/admissions#enquiry">Admission enquiry</Button><Button href="/contact" tone="line" icon="phone">Contact the college</Button></div>
    </div></section>
  );
}
