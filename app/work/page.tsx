"use client"; import { useEffect, useState } from "react"; import { supabase } from "@/lib/supabase";
type P={id:string;title:string;category:string;media_type:string;media_url:string;description:string};
export default function Work(){const [p,setP]=useState<P[]>([]);const [q,setQ]=useState("");
  useEffect(()=>{supabase.from("projects").select("*").order("created_at",{ascending:false}).then(r=>setP((r.data as P[])||[]))},[]);
  const f=p.filter(x=>(x.title+x.category).toLowerCase().includes(q.toLowerCase()));
  return <main className="min-h-screen px-[6vw] py-28"><a href="/" className="text-cy">Back</a><h1 className="text-5xl font-extrabold mt-4">Our <span className="gtext">Work</span></h1>
  <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search projects" className="inp max-w-sm mt-8"/>
  <div className="mt-10 grid gap-6 md:grid-cols-3">{f.map(x=><div key={x.id} className="glass rounded-3xl overflow-hidden group">
    {x.media_type==="image"&&<img src={x.media_url} alt={x.title} loading="lazy" className="aspect-video w-full object-cover transition group-hover:scale-105"/>}
    {x.media_type==="video"&&<video src={x.media_url} controls preload="none" className="aspect-video w-full"/>}
    {x.media_type==="youtube"&&<iframe src={x.media_url} loading="lazy" allowFullScreen className="aspect-video w-full"/>}
    {x.media_type==="instagram"&&<a href={x.media_url} target="_blank" className="grid aspect-video place-items-center text-cy">Open Instagram post</a>}
    <div className="p-5"><span className="text-xs text-cy">{x.category}</span><h3 className="font-semibold">{x.title}</h3></div></div>)}
  {!f.length&&<p className="text-slate-400">No projects yet. Add them from /admin.</p>}</div></main>}
