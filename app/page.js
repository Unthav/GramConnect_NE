import Link from "next/link";
import { STATES, PRODUCTS, FACTS } from "@/lib/data";
export default function Home() {
  return (<>
  <section className="w hero"><div>
    <p className="k">NE-REICON 2026 · Research &amp; Innovation</p>
    <h1>Good things grow in the North East. <em>Let&rsquo;s help them be found.</em></h1>
    <p className="lead">GramConnect NE is a free, friendly catalogue of GI-recognised products from Assam and the seven other North-Eastern states, from Tezpur litchi to Muga silk. It also helps rural producers present their work clearly, and it measures whether that really helps buyers.</p>
    <p><Link className="btn" href="/catalogue">Explore the catalogue</Link> <Link className="btn o" href="/builder">Build a listing</Link></p></div>
    <div className="stack">
      <div className="card fact"><strong>{STATES.length} states</strong><span>Assam, Arunachal Pradesh, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim and Tripura.</span></div>
      <div className="card fact"><strong>{PRODUCTS.length} GI products</strong><span>Each one appears in a cited government or ICAR source. See the catalogue for links.</span></div>
      <div className="card fact"><strong>No tracking</strong><span>No accounts, cookies or contact details. Only anonymous ratings in the study.</span></div></div></section>
  <section className="w sec"><p className="k">How it works</p><h2>Three simple tools, one research question</h2>
    <div className="grid">
      <div className="card"><h3>1. Discover</h3><p>Search and filter products by state and category. Each entry shows its place of origin and GI status.</p><Link href="/catalogue">Open catalogue →</Link></div>
      <div className="card"><h3>2. Present</h3><p>Producers describe a product and get a 0&ndash;100 presentation score with practical tips, then copy a ready-to-share listing.</p><Link href="/builder">Open builder →</Link></div>
      <div className="card"><h3>3. Measure</h3><p>A two-minute randomised study tests whether structured listings earn higher clarity, trust and enquiry intent than plain text.</p><Link href="/study">Join the study →</Link></div></div></section>
  <section className="w sec"><p className="k">The region in numbers</p><h2>A small share of India&rsquo;s people, a large share of its diversity</h2><div className="grid">{FACTS.map(([n,t])=><div className="card" key={n}><span className="big">{n}</span><p>{t}</p></div>)}</div><p className="note" style={{marginTop:14}}>In one government-supported drive, GI tag use was approved for about 800 farmers and entrepreneurs across 13 North-Eastern products (Sentinel Assam). Full source list on the <Link href="/catalogue">catalogue page</Link>.</p></section>
  </>);
}
