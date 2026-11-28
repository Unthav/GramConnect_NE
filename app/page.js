import Link from "next/link";
import { PRODUCTS, FACTS, CAT_COLORS, CATEGORIES } from "@/lib/data";
const FEAT = ["Naga Mircha","Khasi Mandarin","Karbi Anglong Ginger","Chakhesang Shawl"].map(n=>PRODUCTS.find(p=>p.name===n));
export default function Home() {
  return (<>
  <section className="heroband"><div className="w"><p className="k">NE-REICON 2026 · Research &amp; Innovation</p>
    <h1>Discover what the hills and valleys produce.</h1>
    <p>GI-recognised products from eight North-Eastern states, with clear listings that help buyers trust what they see.</p>
    <Link className="btn wh" href="/catalogue">Browse the catalogue</Link><Link className="btn ow" href="/builder">I am a producer</Link></div></section>
  <section className="w pull"><div className="grid">{FEAT.map(p=><article className="card" key={p.id}><div className="blk" style={{background:CAT_COLORS[p.cat]}}/><h3>{p.name}</h3><p>{p.state} &middot; {CATEGORIES[p.cat]}</p></article>)}</div></section>
  <section className="w sec"><div className="grid" style={{gap:28}}>
    <div><h2>Find</h2><p className="lead2" style={{fontSize:16}}>Search {PRODUCTS.length} GI products and filter by state and category.</p><Link href="/catalogue">Open the catalogue →</Link></div>
    <div><h2>Present</h2><p className="lead2" style={{fontSize:16}}>Build a listing and see its presentation score, right in your browser.</p><Link href="/builder">Open the builder →</Link></div>
    <div><h2>Measure</h2><p className="lead2" style={{fontSize:16}}>Join a two-minute anonymous study on whether clear listings help buyers.</p><Link href="/study">Join the study →</Link></div></div></section>
  <section className="w sec"><p className="k">The region in numbers</p><h2>A small share of India&rsquo;s people, a large share of its diversity</h2>
    <div className="grid">{FACTS.map(([n,t])=><div className="card" key={n} style={{padding:"18px 0"}}><span className="big">{n}</span><p>{t}</p></div>)}</div>
    <p className="note" style={{marginTop:14}}>In one government-supported drive, GI tag use was approved for about 800 farmers and entrepreneurs across 13 North-Eastern products (Sentinel Assam). Sources are listed on the <Link href="/catalogue">catalogue page</Link>.</p></section>
  </>);
}
