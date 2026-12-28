"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/data/site";

export function SectionNav({ items }: { items: NavItem[] }) {
  const path = usePathname();
  return <nav className="section-nav" aria-label="In this section"><ul className="wrap">{items.map((l) => <li key={l.href}><Link href={l.href} aria-current={path === l.href ? "page" : undefined}>{l.label}</Link></li>)}</ul></nav>;
}
