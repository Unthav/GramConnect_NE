export default function sitemap(){const s=process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000";
return["","/catalogue","/builder","/study","/resources","/privacy"].map(p=>({url:s+p,lastModified:new Date()}))}
