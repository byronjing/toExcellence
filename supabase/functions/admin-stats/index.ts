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
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  if (req.method !== "POST") return reply({ error: "仅支持 POST" }, 405);
  const token = req.headers.get("Authorization")?.match(/^Bearer (\S+)$/i)?.[1];
  if (!token) return reply({ error: "请先登录" }, 401);
  try {
    const { data, error } = await db.auth.getUser(token);
    if (error || !data.user) return reply({ error: "请重新登录" }, 401);
    const result = await db.rpc("study_admin_stats", { actor: data.user.id });
    if (result.error) {
      if (result.error.code === "42501") return reply({ error: "需要管理员权限" }, 403);
      return reply({ error: "学习数据暂时无法加载" }, 500);
    }
    return reply(result.data);
  } catch {
    return reply({ error: "学习数据暂时无法加载" }, 500);
  }
});
