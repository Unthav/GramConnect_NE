"use client";
import { useState } from "react";
import { STATES, CATEGORIES } from "@/lib/data";
const PII=/(\+?\d[\d\s-]{8,}\d|[\w.+-]+@[\w-]+\.[\w.]+|https?:\/\/|www\.)/i;
export default function Builder(){
  const [f,setF]=useState({name:"",state:"Assam",area:"",cat:0,how:"",rec:"",form:"",route:""});
  const [copied,setCopied]=useState("");
  const set=k=>e=>setF({...f,[k]:e.target.value});
  const rules=[[f.name.trim().length>=3,15,"add a clear product name"],[f.area.trim().length>=3,15,"state the district of origin"],[f.how.trim().length>=40,20,"describe how it is made or grown (40+ characters)"],[f.rec!=="",15,"state its recognition (GI, organic or traditional)"],[f.form.trim().length>=3,15,"describe the form and packaging"],[f.route!=="",20,"choose an enquiry route"]];
  const score=rules.reduce((a,[ok,w])=>a+(ok?w:0),0), tips=rules.filter(r=>!r[0]).map(r=>r[2]);
  const pii=Object.values(f).some(v=>PII.test(String(v)));
  const text=`${f.name}\nState: ${f.state}\nOrigin: ${f.area}\nCategory: ${CATEGORIES[f.cat]}\nRecognition: ${f.rec||"Not stated"}\nHow it is made: ${f.how}\nForm & packaging: ${f.form}\nEnquiry route: ${f.route||"Not stated"}`;
  const copy=async()=>{try{await navigator.clipboard.writeText(text);setCopied("Copied. Paste it anywhere.")}catch{setCopied("Copy was blocked. Please select the text above and copy it.")}};
  return(<div className="two"><form className="card flat" onSubmit={e=>e.preventDefault()} autoComplete="off">
    <label>Product name<input value={f.name} maxLength={60} onChange={set("name")}/></label>
    <label>State<select value={f.state} onChange={set("state")}>{STATES.map(s=><option key={s}>{s}</option>)}</select></label>
    <label>District or area of origin<input value={f.area} maxLength={50} onChange={set("area")}/></label>
    <label>Category<select value={f.cat} onChange={set("cat")}>{CATEGORIES.map((c,i)=><option key={c} value={i}>{c}</option>)}</select></label>
    <label>How it is made or grown<textarea rows={3} maxLength={300} value={f.how} onChange={set("how")}/></label>
    <label>Recognition<select value={f.rec} onChange={set("rec")}><option value="">Not stated</option><option>GI-registered</option><option>Organic-certified</option><option>Traditional / community-made</option></select></label>
    <label>Form &amp; packaging<input value={f.form} maxLength={80} placeholder="e.g. whole dried, 250 g pouch" onChange={set("form")}/></label>
    <label>Enquiry route<select value={f.route} onChange={set("route")}><option value="">Not stated</option><option>Via cooperative / SHG</option><option>Via district handicrafts office</option><option>Via producer&rsquo;s own channel</option></select></label>
    <p className="note">Nothing you type here is sent anywhere. It stays in your browser.</p></form>
  <div className="card flat"><h3>Presentation score</h3><div className="meter"><i style={{width:score+"%"}}/></div>
    <p><b>{score}</b>/100 · {score>=80?"Buyer-ready":score>=50?"Good start":"Needs more detail"}</p>
    <p className="note">{tips.length?"To improve: "+tips.join("; ")+".":"Every rubric element is present. Well done!"}</p>
    {pii?<p className="err" role="alert">Please remove phone numbers, e-mail addresses or links. Use the enquiry-route menu instead, to keep producers safe.</p>:
    <><pre className="out">{text}</pre><button className="btn" onClick={copy}>Copy listing</button> <span className="note" aria-live="polite">{copied}</span></>}</div></div>);
}
