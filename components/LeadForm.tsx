"use client";
import { useState } from "react";
const services=["Custom Software","ERP","CRM","AI Chatbot","AI Automation","Agentic AI","Generative AI","Web Development","Mobile App","UI/UX","API Integration","Cloud","Digital Transformation"];
export default function LeadForm(){
  const [st,setSt]=useState<"idle"|"busy"|"ok"|"err">("idle");
  async function go(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault();
    const fm=e.currentTarget;
    setSt("busy");
    const data:Record<string,string>={};
    new FormData(fm).forEach((v,k)=>{data[k]=String(v)});
    const r=await fetch("/api/leads",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
    setSt(r.ok?"ok":"err");
    if(r.ok) fm.reset();
  }
  return <form onSubmit={go} className="glass rounded-3xl p-8 grid gap-4 max-w-xl">
    <input name="name" required placeholder="Name" className="inp"/><input name="company" placeholder="Company" className="inp"/>
    <input name="email" type="email" required placeholder="Email" className="inp"/><input name="phone" placeholder="Phone" className="inp"/>
    <select name="service" className="inp">{services.map(s=><option key={s} className="bg-ink">{s}</option>)}</select>
    <textarea name="requirements" rows={4} placeholder="Business requirements" className="inp"/>
    <button disabled={st==="busy"} className="btn btn-p">{st==="busy"?"Sending...":"Book Free Consultation"}</button>
    {st==="ok"&&<p className="text-cy">Thank you. We will contact you shortly.</p>}{st==="err"&&<p className="text-red-400">Something went wrong. Please try again.</p>}
  </form>;
}
