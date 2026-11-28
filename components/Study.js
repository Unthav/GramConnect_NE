"use client";
import { useState, useEffect } from "react";
const ITEMS=[["clarity","The product information is clear."],["trust","I would trust this producer's claims."],["intent","I would enquire to buy this product."]];
const PLAIN="Tezpur litchi from Sonitpur district, Assam. It is a GI-registered product of Assam, sold as fresh fruit in season. To enquire, please contact the cooperative or the district office.";
const ROWS=[["Product","Tezpur Litchi"],["Origin","Sonitpur district, Assam"],["Recognition","GI-registered product of Assam"],["Form","Fresh fruit, seasonal"],["Enquiry","Via cooperative or district office"]];
export default function Study(){
  const [order,setOrder]=useState("AB"),[ready,setReady]=useState(false),[agree,setAgree]=useState(false);
  const [step,setStep]=useState(0),[rate,setRate]=useState({A:{},B:{}}),[msg,setMsg]=useState(""),[res,setRes]=useState(null),[hp,setHp]=useState(""),[done,setDone]=useState(false);
  const load=()=>fetch("/api/study").then(r=>r.json()).then(setRes).catch(()=>{});
  useEffect(()=>{setOrder(Math.random()<.5?"AB":"BA");setReady(true);load();try{setDone(localStorage.getItem("gc_done")==="1")}catch{}},[]);
  const k=order[step];
  const next=async()=>{
    if(Object.keys(rate[k]).length<3){setMsg("Please answer all three statements.");return}
    setMsg("");
    if(step===0){setStep(1);return}
    try{const r=await fetch("/api/study",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({order,ratings:rate,website:hp})});
      if(!r.ok)throw 0;try{localStorage.setItem("gc_done","1")}catch{};setDone(true);setStep(2);load()}catch{setMsg("Sorry, we could not save your ratings. Please try again in a moment.")}};
  const pick=(id,n)=>setRate({...rate,[k]:{...rate[k],[id]:n}});
  if(!agree)return(<><div className="card flat"><label className="consent"><input type="checkbox" checked={agree} onChange={e=>setAgree(e.target.checked)}/><span>I am 18 or older and I agree to take part. I understand that my ratings are anonymous, that no personal data is collected, and that I can stop at any time.</span></label><p className="note">The two listings contain the same information. Only their layout differs, so any difference in ratings reflects presentation and not content.</p></div><h2 style={{marginTop:36}}>Pilot results (all participants)</h2><Results r={res}/></>);
  if(!ready)return null;
  return(<><div className="two">
    {step<2?<><div className="card flat"><h3>Listing {step+1}</h3>{k==="A"?<p className="plain">{PLAIN}</p>:<dl>{ROWS.map(([a,b])=><span key={a} style={{display:"contents"}}><dt>{a}</dt><dd>{b}</dd></span>)}</dl>}</div>
    <div className="card flat"><h3>Rate listing {step+1}</h3>{ITEMS.map(([id,t])=><div key={id}><p className="lab">{t}</p><div className="opt" role="group" aria-label={t}>{[1,2,3,4,5].map(n=><button key={n} type="button" aria-pressed={rate[k][id]===n} onClick={()=>pick(id,n)}>{n}</button>)}</div></div>)}
    <p className="note">1 = strongly disagree · 5 = strongly agree</p>
    <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={hp} onChange={e=>setHp(e.target.value)} name="website"/>
    <button className="btn" onClick={next}>{step===0?"Next listing →":"Submit anonymous ratings"}</button><p className="err" role="alert">{msg}</p></div></>
    :<div className="card flat"><h3>Thank you!</h3><p>Your ratings were added anonymously to the pilot results.</p></div>}</div>
    {done&&step<2&&<p className="note">You have already taken part on this device. You are welcome to continue, but one response per person keeps the data clean.</p>}
    <h2 style={{marginTop:36}}>Pilot results (all participants)</h2><Results r={res}/></>);
}
function Results({r}){
  if(!r)return<div className="card flat"><p className="note">Loading results…</p></div>;
  if(r.error)return<div className="card flat"><p className="note">Results are temporarily unavailable.</p></div>;
  if(!r.n)return<div className="card flat"><p className="note">No responses yet. Be the first to take part!</p></div>;
  const m=(g,i)=>r.sums[g][i]/r.n;
  const dz=r.n>1?(()=>{const mu=r.dsum/r.n,v=(r.dsq-r.n*mu*mu)/(r.n-1);return v>0?(mu/Math.sqrt(v)).toFixed(2):"n/a"})():"n/a";
  return(<div className="card flat"><p>Responses (n): <b>{r.n}</b></p>
    {ITEMS.map(([id])=>{const a=m("A",id),b=m("B",id);return<div className="row" key={id}><span style={{textTransform:"capitalize"}}>{id}</span>
      <div><div className="meter"><i style={{width:a/5*100+"%",background:"var(--mu)"}}/></div><div className="meter"><i style={{width:b/5*100+"%"}}/></div></div><span className="note">{(b-a>=0?"+":"")+(b-a).toFixed(2)}</span></div>})}
    <p className="note">Grey bar = plain text mean. Green bar = structured listing mean. Right = difference.</p>
    <p>Paired effect size (dz): <b>{dz}</b></p>
    <p className="note">{r.persistent?"Results are stored in a shared database.":"Demo mode: results are held in server memory and may reset. Connect a database to make them permanent."} This is an unrepresentative pilot; interpret with care.</p></div>);
}
