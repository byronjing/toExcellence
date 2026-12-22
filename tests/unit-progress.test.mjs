import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { unitOption, selectableUnits, selectedUnitId } from "../src/unitProgress.ts";
test("单元列表显示完成/部分完成/未做，筛选及故障降级",()=>{
  const units=[{id:"u1",name:"Unit 1",count:12},{id:"u2",name:"Unit 2",count:15},{id:"u3",name:"Unit 3",count:10}];
  const counts={u1:12,u2:5,u3:0};
  assert.equal(unitOption(units[0],counts),"Unit 1 · ✓ 已做完 12/12");
  assert.equal(unitOption(units[1],counts),"Unit 2 · 已做 5/15");
  assert.equal(unitOption(units[2],counts),"Unit 3 · 未做 0/10");
  assert.equal(unitOption(units[0],null),"Unit 1 · 12 题");
  assert.deepEqual(selectableUnits(units,counts,true).map(u=>u.id),["u2","u3"]);
  assert.equal(selectedUnitId(selectableUnits(units,counts,true),"u1"),"u2");
  assert.deepEqual(selectableUnits(units,null,true),units);
  assert.equal(selectedUnitId([], "u1"),"");
});
test("云端已做题按账号、题库、题号去重，无记录及漏答不计入",async t=>{
  const db=new PGlite(); t.after(()=>db.close());
  await db.exec(`
    create role anon; create role authenticated; create role service_role;
    create schema study;
    create table study.members(id uuid);
    create table study.units(bank text,id text);
    create table study.questions(bank text,id text,unit text);
    create table study.attempts(owner uuid,bank text,question text,answer jsonb);
    create table study.sessions(owner uuid,bank text,mode text,finished boolean,answers jsonb);
    insert into study.members values ('00000000-0000-0000-0000-000000000001'),('00000000-0000-0000-0000-000000000002');
    insert into study.units values ('a','u1'),('a','u2'),('a','u3'),('b','u1');
    insert into study.questions values ('a','q1','u1'),('a','q2','u1'),('a','q3','u2'),('b','q1','u1');
    insert into study.attempts values
      ('00000000-0000-0000-0000-000000000001','a','q1','["A"]'),
      ('00000000-0000-0000-0000-000000000001','a','q1','["B"]'),
      ('00000000-0000-0000-0000-000000000001','a','q3','[]'),
      ('00000000-0000-0000-0000-000000000001','a','removed','["A"]'),
      ('00000000-0000-0000-0000-000000000002','a','q3','["A"]'),
      ('00000000-0000-0000-0000-000000000001','b','q1','["A"]');
    insert into study.sessions values
      ('00000000-0000-0000-0000-000000000001','a','unit',false,'{"q1":["A"],"q2":["B"]}'),
      ('00000000-0000-0000-0000-000000000001','a','exam',false,'{"q3":["A"]}');
    grant usage on schema study to service_role;
    grant select on all tables in schema study to service_role;
  `);
  await db.exec(readFileSync("supabase/migrations/20261222124519_unit_progress.sql","utf8"));
  await db.exec("set role authenticated");
  await assert.rejects(db.query("select public.study_unit_progress('00000000-0000-0000-0000-000000000001','a')"),/permission denied/);
  await db.exec("set role service_role");
  await assert.rejects(db.query("select public.study_unit_progress(null,'a')"),/登录权限/);
  const rpc=async(uid,bank)=>(await db.query("select public.study_unit_progress($1,$2) v",[uid,bank])).rows[0].v;
  assert.deepEqual(await rpc("00000000-0000-0000-0000-000000000001","a"),{u1:2,u2:0,u3:0});
  assert.deepEqual(await rpc("00000000-0000-0000-0000-000000000002","a"),{u1:0,u2:1,u3:0});
  assert.deepEqual(await rpc("00000000-0000-0000-0000-000000000001","b"),{u1:1});
});
