import dynamic from "next/dynamic"; import LeadForm from "@/components/LeadForm";
const Hero3D=dynamic(()=>import("@/components/Hero3D"),{ssr:false});
const svc=["Custom Software","ERP Development","CRM Development","AI Chatbots","AI Automation","Agentic AI","Generative AI","Process Automation","Web Development","Mobile Apps","UI/UX Design","API Integration","Cloud Solutions","Digital Transformation"];
const prods=[["TAQVION ERP","95+ industry configurations. Sales, stock, accounts, reports."],["TAQVION HMS","Patients, doctors, appointments, pharmacy, records."],["Billing & Inventory","Smart billing, barcodes, stock and purchase control."]];
export default function Home(){return <main className="relative overflow-hidden">
  <div className="pointer-events-none absolute -top-40 left-1/2 h-[700px] w-[900px] -translate-x-1/2 rounded-full bg-bl/25 blur-[140px]"/>
  <nav className="fixed top-0 inset-x-0 z-30 flex justify-between items-center px-[6vw] py-4 glass"><b className="tracking-[.25em]">TAQVION</b>
    <div className="hidden md:flex gap-8 text-sm text-slate-300"><a href="#services">Services</a><a href="#products">Products</a><a href="/work">Work</a></div><a href="#book" className="btn btn-p text-sm">Book a Call</a></nav>
  <section className="relative grid md:grid-cols-2 items-center min-h-screen px-[6vw] pt-28 gap-6">
    <div><span className="glass rounded-full px-4 py-1 text-sm text-cy">AI and Software Engineering</span>
      <h1 className="mt-6 text-5xl md:text-7xl font-extrabold leading-[1.02] tracking-tight">Building Intelligent Businesses. <span className="gtext">Engineering the Future.</span></h1>
      <p className="mt-6 text-lg text-slate-300 max-w-xl">From custom software and enterprise systems to next-generation AI automation, Taqvion transforms business ideas into powerful digital solutions.</p>
      <div className="mt-8 flex flex-wrap gap-3"><a href="#services" className="btn btn-p">Explore Our Solutions</a><a href="/work" className="btn glass">View Our Work</a><a href="#book" className="btn glass">Book a Free Consultation</a></div></div>
    <div className="h-[560px]"><Hero3D/></div></section>
  <section id="services" className="px-[6vw] py-28"><h2 className="text-4xl md:text-5xl font-extrabold">Our <span className="gtext">Services</span></h2>
    <div className="mt-12 grid gap-4 grid-cols-2 md:grid-cols-4">{svc.map((s,i)=><div key={s} className="glass rounded-2xl p-6 transition hover:-translate-y-2 hover:border-cy/60"><span className="text-cy text-sm">{String(i+1).padStart(2,"0")}</span><h3 className="mt-6 font-semibold">{s}</h3></div>)}</div></section>
  <section id="products" className="px-[6vw] py-28"><h2 className="text-4xl md:text-5xl font-extrabold">Taqvion <span className="gtext">Products</span></h2>
    <div className="mt-12 grid md:grid-cols-3 gap-6">{prods.map(([t,d])=><div key={t} className="glass rounded-3xl p-8 transition hover:-translate-y-2 hover:shadow-[0_0_60px_rgba(8,217,238,.25)]"><h3 className="text-2xl font-bold">{t}</h3><p className="mt-3 text-slate-300">{d}</p><a href="#book" className="btn btn-p mt-8 inline-block text-sm">Request a Demo</a></div>)}</div></section>
  <section id="book" className="px-[6vw] py-28"><h2 className="text-4xl md:text-5xl font-extrabold mb-10">Book a Free <span className="gtext">Consultation</span></h2><LeadForm/></section>
  <footer className="px-[6vw] py-10 text-center text-slate-400 border-t border-white/10">TAQVION. Build. Automate. Grow.</footer></main>}
