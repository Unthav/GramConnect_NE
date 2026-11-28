"use client";
import { useState } from "react";
import { STATES, CATEGORIES, PRODUCTS, CAT_COLORS } from "@/lib/data";
export default function Catalogue() {
  const [q,setQ]=useState(""),[s,setS]=useState(""),[c,setC]=useState("");
  const r=PRODUCTS.filter(p=>(!s||p.state===s)&&(c===""||p.cat===+c)&&(!q||(p.name+p.state+p.area).toLowerCase().includes(q.toLowerCase().trim())));
  return (<><div className="bar" role="search">
    <input type="search" value={q} maxLength={60} onChange={e=>setQ(e.target.value)} placeholder="Search product, state or district" aria-label="Search"/>
    <select value={s} onChange={e=>setS(e.target.value)} aria-label="State"><option value="">All states</option>{STATES.map(x=><option key={x}>{x}</option>)}</select>
    <select value={c} onChange={e=>setC(e.target.value)} aria-label="Category"><option value="">All categories</option>{CATEGORIES.map((x,i)=><option key={x} value={i}>{x}</option>)}</select>
    <span className="note" aria-live="polite">{r.length} of {PRODUCTS.length} products</span></div>
    <div className="grid">{r.map(p=><article className="card" key={p.id}><div className="blk" style={{background:CAT_COLORS[p.cat]}}/><h3>{p.name}</h3>
      <p><span className="tag">{p.state}</span><span className="tag">{CATEGORIES[p.cat]}</span><span className="tag gi">GI-recognised</span></p>
      <p>{p.blurb}</p><p className="note">Origin: {p.area}</p></article>)}</div>
    {!r.length&&<p>No matches yet. Try a different state or clear the search.</p>}</>);
}
