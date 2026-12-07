import { z } from "zod"; import { NextResponse } from "next/server"; import { supabase } from "@/lib/supabase";
const S=z.object({name:z.string().trim().min(2).max(100),company:z.string().max(120).optional(),email:z.string().email().max(160),phone:z.string().max(30).optional(),service:z.string().max(80).optional(),requirements:z.string().max(2000).optional()});
export async function POST(req:Request){
  const p=S.safeParse(await req.json().catch(()=>null)); if(!p.success) return NextResponse.json({error:"Invalid input"},{status:400});
  const {error}=await supabase.from("leads").insert({...p.data,source:"website"});
  return error?NextResponse.json({error:"Could not save"},{status:500}):NextResponse.json({ok:true});
}
