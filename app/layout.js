import "@fontsource/dm-sans/400.css";import "@fontsource/dm-sans/700.css";import "@fontsource/dm-serif-display/400.css";
import "./globals.css";
import Link from "next/link";
import { OWNER, REPO } from "@/lib/data";
const site = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
export const metadata = {
  metadataBase: new URL(site), authors: [{ name: OWNER }], creator: OWNER, publisher: OWNER,
  title: { default: "GramConnect North East | Discover what the hills and valleys produce", template: "%s | GramConnect NE" },
  description: "GI-recognised products from the eight North-Eastern states, with a free listing builder for producers and an anonymous research pilot.",
  openGraph: { title: "GramConnect North East", description: "Discover GI-recognised products from Assam and the North East.", type: "website", locale: "en_IN" }
};
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#0B6E80" };
const nav = [["/catalogue","Catalogue"],["/builder","Listing builder"],["/study","Research"],["/resources","Support"],["/privacy","Privacy"]];
export default function Root({ children }) {
  return (<html lang="en"><body>
    <a className="skip" href="#main">Skip to content</a>
    <header><div className="w top"><Link className="logo" href="/">GramConnect NE</Link><nav aria-label="Primary">{nav.map(([h,t])=><Link key={h} href={h}>{t}</Link>)}</nav></div></header>
    <main id="main">{children}</main>
    <footer><div className="w">
      <div className="fl"><Link href="/privacy">Privacy policy</Link><Link href="/catalogue">Catalogue &amp; sources</Link><a href={REPO} rel="noopener noreferrer" target="_blank">Source code &amp; feedback</a></div>
      <p>&copy; {new Date().getFullYear()} {OWNER}. All rights reserved.</p>
      <p>GramConnect North East is a research and innovation prototype built for NE-REICON 2026. It is a discovery tool, not a payment platform or certifying authority. Product names are the property of their registered proprietors. Please confirm GI and authorised-user status with the official GI Registry before trading.</p>
    </div></footer></body></html>);
}
