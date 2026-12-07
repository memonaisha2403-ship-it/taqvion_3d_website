"use client"; import { useEffect, useState } from "react"; import { supabase } from "@/lib/supabase";
const ST=["New Lead","Contacted","Interested","Meeting Scheduled","Proposal Sent","Negotiation","Won","Lost"];
export default function Admin(){
  const [ok,setOk]=useState<boolean|null>(null);const [leads,setL]=useState<any[]>([]);const [proj,setPr]=useState<any[]>([]);const [msg,setMsg]=useState("");
  async function load(){const {data:{user}}=await supabase.auth.getUser();if(!user)return setOk(false);
    const a=await supabase.from("admin_users").select("user_id").maybeSingle();if(!a.data){setOk(false);return}
    setOk(true);setL((await supabase.from("leads").select("*").order("created_at",{ascending:false})).data||[]);setPr((await supabase.from("projects").select("*").order("created_at",{ascending:false})).data||[])}
  useEffect(()=>{load()},[]);
  async function login(e:React.FormEvent<HTMLFormElement>){e.preventDefault();const f=new FormData(e.currentTarget);
    const {error}=await supabase.auth.signInWithPassword({email:f.get("e") as string,password:f.get("p") as string});setMsg(error?error.message:"");load()}
  async function upd(id:string,status:string){await supabase.from("leads").update({status}).eq("id",id);load()}
  async function add(e:React.FormEvent<HTMLFormElement>){e.preventDefault();const fm=e.currentTarget;const f=new FormData(fm);const type=f.get("type") as string;let url=f.get("url") as string;const file=f.get("file") as File;
    if((type==="image"||type==="video")&&file&&file.size){const path=`${Date.now()}-${file.name.replace(/[^\w.]/g,"_")}`;const u=await supabase.storage.from("portfolio").upload(path,file);
      if(u.error)return setMsg(u.error.message);url=supabase.storage.from("portfolio").getPublicUrl(path).data.publicUrl}
    const r=await supabase.from("projects").insert({title:f.get("title"),category:f.get("cat"),description:f.get("desc"),media_type:type,media_url:url});
    setMsg(r.error?r.error.message:"Added");if(!r.error)fm.reset();load()}
  if(ok===null)return <p className="p-10">Loading...</p>;
  if(!ok)return <main className="min-h-screen grid place-items-center"><form onSubmit={login} className="glass rounded-3xl p-8 w-96 grid gap-4"><h1 className="text-2xl font-bold">Admin <span className="gtext">Login</span></h1>
    <input name="e" type="email" placeholder="Email" className="inp"/><input name="p" type="password" placeholder="Password" className="inp"/><button className="btn btn-p">Sign in</button><p className="text-sm text-red-400">{msg}</p></form></main>;
  return <main className="px-[5vw] py-10"><div className="flex justify-between"><h1 className="text-3xl font-extrabold">TAQVION <span className="gtext">Admin</span></h1><button className="btn glass" onClick={async()=>{await supabase.auth.signOut();setOk(false)}}>Sign out</button></div>
  <h2 className="mt-10 text-xl font-bold">Leads ({leads.length})</h2>
  <div className="glass rounded-2xl mt-4 overflow-x-auto"><table className="w-full text-sm"><thead className="text-left text-cy"><tr>{["#","Name","Company","Email","Phone","Service","Requirements","Status"].map(h=><th key={h} className="p-3">{h}</th>)}</tr></thead><tbody>
  {leads.map(l=><tr key={l.id} className="border-t border-white/10"><td className="p-3">{l.lead_no}</td><td>{l.name}</td><td>{l.company}</td><td>{l.email}</td><td>{l.phone}</td><td>{l.service}</td><td className="max-w-xs truncate">{l.requirements}</td>
  <td><select value={l.status} onChange={e=>upd(l.id,e.target.value)} className="inp !py-1">{ST.map(s=><option key={s} className="bg-ink">{s}</option>)}</select></td></tr>)}</tbody></table></div>
  <h2 className="mt-12 text-xl font-bold">Add Project</h2>
  <form onSubmit={add} className="glass rounded-2xl p-6 mt-4 grid gap-3 max-w-xl"><input name="title" required placeholder="Title" className="inp"/><input name="cat" required placeholder="Category" className="inp"/><textarea name="desc" placeholder="Description" className="inp"/>
    <select name="type" className="inp">{["image","video","youtube","instagram"].map(t=><option key={t} className="bg-ink">{t}</option>)}</select>
    <input name="file" type="file" accept="image/*,video/*" className="inp"/><input name="url" placeholder="Or paste URL (YouTube embed or Instagram link)" className="inp"/><button className="btn btn-p">Publish</button><p className="text-sm text-cy">{msg}</p></form>
  <h2 className="mt-12 text-xl font-bold">Projects ({proj.length})</h2>
  {proj.map(p=><div key={p.id} className="glass rounded-xl p-4 mt-3 flex justify-between"><span>{p.title} <i className="text-cy text-xs">{p.category}</i></span><button className="text-red-400" onClick={async()=>{await supabase.from("projects").delete().eq("id",p.id);load()}}>Delete</button></div>)}</main>}
