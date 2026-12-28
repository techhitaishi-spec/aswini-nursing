"use client";
import { useState } from "react";
import { Button } from "./ui";

const criteria = [
  { title: "Age", text: "At least 17 years on 31 December of the year of admission." },
  { title: "Qualification", text: "Passed 10 + 2 with Science (Physics, Chemistry, Biology) and English Core or English Elective, from a recognised board." },
  { title: "Marks", text: "An aggregate of 45% or more." },
  { title: "Health", text: "Medically fit." },
];

/** The published admission criteria. Applicants can tick each one to check themselves. */
export function Eligibility() {
  const [ticks, setTicks] = useState(() => criteria.map(() => false));
  const met = ticks.filter(Boolean).length;
  const all = met === criteria.length;
  return (
    <div className="criteria">
      <ul>{criteria.map((c, i) => (
        <li key={c.title}><label>
          <input type="checkbox" checked={ticks[i]} onChange={() => setTicks((t) => t.map((v, k) => (k === i ? !v : v)))} />
          <b>{c.title}</b><span>{c.text}</span>
        </label></li>
      ))}</ul>
      <div className="criteria-end" data-ready={all || undefined}>
        <p role="status">{all ? "You meet the published criteria." : met ? `${met} of ${criteria.length} criteria met.` : "Tick each condition you meet."}</p>
        {all && <Button href="#enquiry" tone="green">Send an enquiry</Button>}
      </div>
    </div>
  );
}
