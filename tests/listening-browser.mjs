// Optional local browser regression, using in-memory database and fake session only.
import {createRequire} from "node:module";
import {readFileSync,readdirSync} from "node:fs";
import assert from "node:assert/strict";
const require=createRequire(process.cwd()+"/package.json");
const {PGlite}=require("@electric-sql/pglite");
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||"playwright");
const p=new PGlite();
await p.exec("create schema auth;create table auth.users(id uuid primary key,raw_app_meta_data jsonb);create role anon;create role authenticated;create role service_role bypassrls;");
for(const f of readdirSync("supabase/migrations").filter(f=>!f.includes("expiry")&&!f.includes("credentials")).sort())await p.exec(readFileSync("supabase/migrations/"+f,"utf8"));
const uid="00000000-0000-4000-8000-000000000002";
await p.query("insert into auth.users values($1,$2)",[uid,JSON.stringify({username:"test",name:"模拟测试",admin:true,provisioned:true})]);
const rpc=async(op,data={})=>(await p.query("select public.study_api($1,$2,$3) v",[uid,op,JSON.stringify({...data,clientVersion:2})])).rows[0].v;
const papers=JSON.parse(readFileSync("src/listeningData.json","utf8"));
const bank={version:1,id:"english-listening-mock-2026",name:"英语听力模拟考试",units:papers.map(x=>({id:x.id,name:x.name,questions:x.segments.flatMap(g=>g.questions.map(q=>({id:x.id+"-q"+String(q.number).padStart(2,"0"),type:"single",stem:q.stem,options:q.options,answer:[q.answer],explanation:q.explanation}))) }))};
await rpc("import",bank);
for(const unit of bank.units)await rpc("plan",{name:unit.name,bank:bank.id,units:[unit.id],counts:{single:25},minutes:30});
let browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_BIN||"/usr/bin/chromium",args:["--no-sandbox","--disable-dev-shm-usage"]});
let page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
let errors=[];page.on("pageerror",e=>errors.push(e.message));
await page.route("**/functions/v1/api",async r=>{const b=r.request().postDataJSON();try{await r.fulfill({json:await rpc(b.op,b.p),headers:{"Access-Control-Allow-Origin":"*"}})}catch(e){await r.fulfill({status:400,json:{error:e.message}})}});
await page.route("**/functions/v1/unit-progress",r=>r.fulfill({json:{},headers:{"Access-Control-Allow-Origin":"*"}}));
await page.route("https://omuyuybdustwqnecesny.supabase.co/auth/v1/**",r=>r.abort());
await page.addInitScript(({uid})=>{
 const payload=btoa(JSON.stringify({sub:uid,exp:Math.floor(Date.now()/1000)+3600,role:"authenticated"}));
 localStorage.setItem("sb-omuyuybdustwqnecesny-auth-token",JSON.stringify({
 access_token:"eyJhbGciOiJIUzI1NiJ9."+payload+".test",refresh_token:"test",
 expires_at:Math.floor(Date.now()/1000)+3600,expires_in:3600,token_type:"bearer",
 user:{id:uid,aud:"authenticated",role:"authenticated",email:"test@example.invalid"}}));
},{uid});
try{
 await page.goto("http://127.0.0.1:5175/#/listening");
 await page.getByRole("heading",{name:"英语听力模拟考试"}).waitFor();
 assert.equal(await page.locator(".listen-paper").count(),3);
 assert.equal(await page.locator(".listen-question").count(),0);
 await page.getByRole("button",{name:/开始考试/}).click();
 await page.locator(".listen-question").first().waitFor({timeout:15000});
 assert.equal(await page.locator(".listen-question").count(),25);
 assert.equal(await page.locator(".listen-review").count(),0);
 assert.ok(await page.locator(".listen-status").innerText().then(s=>s.includes("审题倒计时")));
 await page.waitForTimeout(1500);
 const a=await page.locator(".listening-exam audio").evaluate(e=>({time:e.currentTime,duration:e.duration,paused:e.paused,controls:e.controls}));
 assert.ok(a.time>0&&a.time<45&&!a.paused&&!a.controls&&a.duration>800);
 // Test boundary without waiting through the entire exam; user cannot seek in the UI.
 await page.locator(".listening-exam audio").evaluate(e=>{e.currentTime=44.5});
 await page.waitForTimeout(1400);
 assert.match(await page.locator(".listen-status").innerText(),/正在播放/);
 for(let i=0;i<25;i++){
  const q=papers[0].segments.flatMap(s=>s.questions)[i];
  await page.locator(".listen-question").nth(i).locator("input").nth(q.answer.charCodeAt(0)-65).check();
 }
 assert.match(await page.locator(".listen-status").innerText(),/已答 25\/25/);
 await page.locator(".listening-exam audio").evaluate(e=>{e.currentTime=e.duration-0.25});
 await page.getByRole("heading",{name:"25 / 25"}).waitFor({timeout:15000});
 await page.getByText("成绩已同步至云端",{exact:true}).waitFor({timeout:20000});
 const x=await p.query("select count(*)::int n, count(*) filter(where correct)::int correct from study.attempts where owner=$1 and bank=$2",[uid,bank.id]);
 assert.deepEqual(x.rows[0],{n:25,correct:25});
 assert.equal(await page.locator(".listen-review").count(),25);
 assert.deepEqual(errors,[]);
 console.log("Mobile-browser flow passed: 25 visible options, 45s transition, no replay controls, auto-submit, real local SQL sync 25/25.");
 await page.getByRole("button",{name:"返回试卷选择"}).click();
 await page.getByRole("button",{name:/听力模拟二/}).click();
 await page.getByRole("button",{name:/开始考试/}).click();
 await page.locator(".listen-question").first().waitFor();
 assert.equal(await page.locator(".listen-question").count(),25);
 assert.match(await page.locator(".listen-status").innerText(),/已答 0\/25/);
 console.log("Second paper starts fresh; score history retained.");
}finally{await browser.close();await p.close()}
