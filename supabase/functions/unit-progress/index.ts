import { createClient } from "npm:@supabase/supabase-js@2.99.1";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false, autoRefreshToken: false },
});
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const reply = (body: unknown, status = 200) => Response.json(body, { status, headers: { ...cors, "Cache-Control": "no-store" } });
Deno.serve(async req => {
  if (req.method === "OPTIONS") return new Response(null, {headers:cors});
  if (req.method !== "POST") return reply({error:"仅支持 POST"},405);
  const token = req.headers.get("Authorization")?.match(/^Bearer (\S+)$/i)?.[1];
  if (!token) return reply({error:"请先登录"},401);
  try {
    const {data,error} = await db.auth.getUser(token);
    if(error || !data.user) return reply({error:"请重新登录"},401);
    const {bank} = await req.json();
    if(typeof bank !== "string" || !bank || bank.length>200) return reply({error:"请选择题库"},400);
    const result=await db.rpc("study_unit_progress",{actor:data.user.id,bank_id:bank});
    if(result.error) return reply({error:"进度读取失败"},result.error.code==="42501"?403:500);
    return reply(result.data);
  } catch { return reply({error:"进度读取失败"},500); }
});
