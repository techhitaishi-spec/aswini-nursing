"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Marks elements as they scroll into view. The movement itself lives in CSS, and is skipped for visitors who prefer reduced motion. */
export function MotionRoot() {
  const path = usePathname();
  useEffect(() => {
    // The tall top margin counts everything already scrolled past as seen, so fast jumps never leave gaps.
    const seen = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) { entry.target.setAttribute("data-in", ""); seen.unobserve(entry.target); }
    }, { rootMargin: "100000px 0px -10% 0px", threshold: 0.05 });
    const watch = (root: ParentNode) => root.querySelectorAll("[data-reveal]:not([data-in])").forEach((el) => seen.observe(el));
    watch(document);
    const added = new MutationObserver((changes) => changes.forEach((c) => c.addedNodes.forEach((n) => {
      if (!(n instanceof HTMLElement)) return;
      if (n.matches("[data-reveal]:not([data-in])")) seen.observe(n);
      watch(n);
    })));
    added.observe(document.body, { childList: true, subtree: true });
    return () => { seen.disconnect(); added.disconnect(); };
  }, [path]);
  useEffect(() => {
    const mark = () => document.documentElement.toggleAttribute("data-scrolled", scrollY > 60);
    mark();
    addEventListener("scroll", mark, { passive: true });
    return () => removeEventListener("scroll", mark);
  }, []);
  return null;
}
