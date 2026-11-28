import "./globals.css";
import Link from "next/link";
const site = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
export const metadata = {
  metadataBase: new URL(site),
  title: { default: "GramConnect North East | Rural products, presented well", template: "%s | GramConnect NE" },
  description: "A friendly digital catalogue of GI-recognised products from the eight North-Eastern states, with a free listing builder for producers and an open research pilot.",
  openGraph: { title: "GramConnect North East", description: "Discover GI-recognised products from Assam and the North East.", type: "website", locale: "en_IN" }
};
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#fffdf8" };
const nav = [["/catalogue","Catalogue"],["/builder","Listing builder"],["/study","Research study"],["/resources","Support & schemes"],["/privacy","Privacy"]];
export default function Root({ children }) {
  return (<html lang="en"><body>
    <a className="skip" href="#main">Skip to content</a>
    <header><div className="w bar0"><Link className="logo" href="/">Gram<b>Connect</b> NE</Link>
      <nav aria-label="Primary">{nav.map(([h,t])=><Link key={h} href={h}>{t}</Link>)}</nav></div><div className="gam" aria-hidden="true"/></header>
    <main id="main">{children}</main>
    <footer><div className="w"><p>GramConnect North East is a research and innovation prototype built for NE-REICON 2026. It is a discovery tool, not a payment platform or certifying authority. Please confirm GI and authorised-user status with the official GI Registry before trading.</p></div></footer>
  </body></html>);
}
