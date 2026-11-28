import { RESOURCES } from "@/lib/data";
export const metadata = { title: "Support & schemes", description: "Official bodies that support North-Eastern producers, artisans and entrepreneurs." };
export default function Page(){return(<div className="w sec"><p className="k">Where to get support</p><h1>Support for producers and entrepreneurs</h1>
<p className="lead2">These official organisations offer information, finance, marketing support and GI verification. Visit their sites for current schemes and eligibility.</p>
<div className="grid">{RESOURCES.map(([n,u,d])=><article className="card flat" key={u}><h3>{n}</h3><p>{d}</p><a href={u} rel="noopener noreferrer" target="_blank">Visit website ↗</a></article>)}</div></div>)}
