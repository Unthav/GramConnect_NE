// Stores ONLY aggregate counters (no per-person records, no IP, no identifiers).
const URL_=(process.env.UPSTASH_REDIS_REST_URL||process.env.KV_REST_API_URL), TOK=(process.env.UPSTASH_REDIS_REST_TOKEN||process.env.KV_REST_API_TOKEN), KEY="gc:study";
export const persistent=!!(URL_&&TOK);
const mem=globalThis.__gc||(globalThis.__gc={});
async function pipe(cmds){const r=await fetch(URL_+"/pipeline",{method:"POST",headers:{Authorization:"Bearer "+TOK,"Content-Type":"application/json"},body:JSON.stringify(cmds),cache:"no-store"});if(!r.ok)throw new Error("store");return r.json()}
export async function add(fields){
  if(!persistent){for(const[k,v]of Object.entries(fields))mem[k]=(mem[k]||0)+v;return}
  await pipe(Object.entries(fields).map(([k,v])=>["HINCRBY",KEY,k,v]));
}
export async function read(){
  let h=mem;
  if(persistent){const[{result}]=await pipe([["HGETALL",KEY]]);h={};for(let i=0;i<(result||[]).length;i+=2)h[result[i]]=+result[i+1]}
  const g=x=>h[x]||0,ids=["clarity","trust","intent"],sums={A:{},B:{}};
  ids.forEach(i=>{sums.A[i]=g("A_"+i);sums.B[i]=g("B_"+i)});
  return{n:g("n"),sums,dsum:g("dsum"),dsq:g("dsq"),persistent};
}
