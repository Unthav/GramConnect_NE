import Catalogue from "@/components/Catalogue";
import { SOURCES } from "@/lib/data";
export const metadata = { title: "Catalogue", description: "Search GI-recognised products from Assam, Arunachal Pradesh, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim and Tripura." };
export default function Page(){return(<div className="w sec"><p className="k">Regional catalogue</p><h1>GI-recognised products of the North East</h1>
<p className="lead2">Every entry appears in at least one of the sources listed below. Please confirm a producer&rsquo;s authorised-user status, grade and availability before you buy.</p>
<Catalogue/><h2 style={{marginTop:40}}>Sources</h2><ul className="note">{SOURCES.map(([t,u])=><li key={u}><a href={u} rel="noopener noreferrer" target="_blank">{t}</a></li>)}</ul></div>)}
