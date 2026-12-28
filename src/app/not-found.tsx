import type { Metadata } from "next";
import { Button } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };
export default function NotFound() {
  return <section className="lost green"><div className="wrap"><h1>Page not found</h1><p>The address may have changed. Please return to the home page or contact the college.</p><div className="row"><Button href="/">Go to the home page</Button><Button href="/contact" tone="line">Contact us</Button></div></div></section>;
}
