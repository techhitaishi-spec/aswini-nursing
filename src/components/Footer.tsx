import Link from "next/link";
import { nav, site, topLinks } from "@/data/site";
import { Icon } from "./Icon";

const flat = nav.flatMap((n) => n.children ?? [n]);
const columns = [
  { title: "Quick links", links: flat.filter((l) => ["/", "/about", "/administration", "/contact"].includes(l.href)) },
  { title: "Study", links: flat.filter((l) => /academics|admissions|results|placements|alumni/.test(l.href)) },
  { title: "Campus", links: [...topLinks, ...flat.filter((l) => l.href === "/news")] },
];

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div className="foot-brand">
          <Link href="/" aria-label={`${site.name}, home`}><img src="/sims-crest.webp" width={600} height={800} alt="" loading="lazy" /></Link>
          <address>
            <b>{site.name}</b>
            <span>{site.group}</span>
            <a href={site.map} target="_blank" rel="noreferrer"><Icon name="pin" size={18} />{site.address}</a>
            <a href={site.phone.href}><Icon name="phone" size={18} />{site.phone.label}</a>
            <a href={`mailto:${site.email}`}><Icon name="mail" size={18} />{site.email}</a>
          </address>
        </div>
        {columns.map((c) => <nav key={c.title} aria-label={c.title}><h2>{c.title}</h2><ul>{c.links.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul></nav>)}
      </div>
      <div className="wrap foot-end"><p>© 2026 {site.name}. All rights reserved.</p><p><a href={site.groupUrl} target="_blank" rel="noreferrer">Visit the SIMS Group website</a></p>{site.social.length > 0 && <p>{site.social.map((s) => <a key={s.href} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>)}</p>}</div>
    </footer>
  );
}
