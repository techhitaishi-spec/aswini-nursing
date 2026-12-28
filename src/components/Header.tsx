"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { nav, site, topLinks } from "@/data/site";
import { Icon } from "./Icon";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const active = (href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`));
  const current = (href: string) => (path === href ? ("page" as const) : undefined);

  useEffect(() => { setOpen(null); setDrawer(false); }, [path]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); setDrawer((was) => { if (was) toggle.current?.focus(); return false; }); } };
    const away = (e: PointerEvent) => { if (!bar.current?.contains(e.target as Node)) setOpen(null); };
    const wide = matchMedia("(min-width: 1240px)");
    const widen = () => { if (wide.matches) setDrawer(false); };
    document.addEventListener("keydown", key); document.addEventListener("pointerdown", away); wide.addEventListener("change", widen);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", away); wide.removeEventListener("change", widen); };
  }, []);
  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    if (drawer) panel.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    return () => { document.body.style.overflow = ""; };
  }, [drawer]);

  return (
    <>
      <div className="strip"><div className="wrap">
        <ul>
          <li><a href={site.phone.href}><Icon name="phone" size={16} />{site.phone.label}</a></li>
          <li><a href={`mailto:${site.email}`}><Icon name="mail" size={16} />{site.email}</a></li>
        </ul>
        <nav aria-label="More pages"><ul>{topLinks.map((l) => <li key={l.href}><Link href={l.href} aria-current={current(l.href)}>{l.label}</Link></li>)}</ul></nav>
      </div></div>
      <header className="bar" ref={bar}><div className="wrap">
        <Link className="logo" href="/" aria-label={`${site.name}, home`}><img src="/sims-crest.webp" width={600} height={800} alt="" /><span><b>Aswini</b><small>College of Nursing</small></span></Link>
        <nav className="menu" aria-label="Main"><ul>{nav.map((item) => (
          <li key={item.label} onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(item.children ? item.label : null)} onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(null)}>
            {item.children ? (
              <>
                <button type="button" className={item.children.some((c) => active(c.href)) ? "is-on" : ""} aria-expanded={open === item.label} aria-controls={`drop-${item.href.split("/")[1]}`}
                  onClick={(e) => { const mouse = (e.nativeEvent as PointerEvent).pointerType === "mouse"; setOpen((now) => (!mouse && now === item.label ? null : item.label)); }}>{item.label}<Icon name="chevron" size={15} /></button>
                <ul className="drop" id={`drop-${item.href.split("/")[1]}`} data-open={open === item.label || undefined}>
                  {item.children.map((c) => <li key={c.href}><Link href={c.href} aria-current={current(c.href)} onClick={() => setOpen(null)}>{c.label}</Link></li>)}
                </ul>
              </>
            ) : <Link href={item.href} className={active(item.href) ? "is-on" : ""} aria-current={current(item.href)}>{item.label}</Link>}
          </li>
        ))}</ul></nav>
        <Link className="btn btn-gold bar-apply" href="/admissions"><span>Apply Now</span><Icon name="arrow" size={17} /></Link>
        <button ref={toggle} type="button" className="burger" aria-label={drawer ? "Close menu" : "Open menu"} aria-expanded={drawer} aria-controls="drawer" onClick={() => setDrawer((d) => !d)}><i /><i /><i /></button>
      </div>
      <div className="drawer" id="drawer" data-open={drawer || undefined} inert={!drawer} ref={panel}>
        <nav aria-label="Mobile"><ul>{[...nav, ...topLinks].map((item, i) => (
          <li key={item.label} className={i >= nav.length ? "is-small" : ""} style={{ "--i": i } as CSSProperties}>
            {item.children ? <><span>{item.label}</span><ul>{item.children.map((c) => <li key={c.href}><Link href={c.href} aria-current={current(c.href)} onClick={() => setDrawer(false)}>{c.label}</Link></li>)}</ul></>
              : <Link href={item.href} aria-current={current(item.href)} onClick={() => setDrawer(false)}>{item.label}</Link>}
          </li>
        ))}</ul></nav>
        <Link className="btn btn-gold" href="/admissions" onClick={() => setDrawer(false)}><span>Apply Now</span><Icon name="arrow" size={17} /></Link>
        <p><a href={site.phone.href}><Icon name="phone" />{site.phone.label}</a><a href={`mailto:${site.email}`}><Icon name="mail" />{site.email}</a></p>
      </div></header>
    </>
  );
}
