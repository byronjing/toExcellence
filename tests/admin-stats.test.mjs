import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
test("管理员统计：权限、非空作答、历史数据及零记录用户", async t => {
  const db = new PGlite(); t.after(()=>db.close());
  await db.exec(`
    create role anon; create role authenticated; create role service_role;
    create schema study;
    create table study.members(id uuid, username text, name text, admin boolean);
    create table study.banks(id text, name text);
    create table study.sessions(owner uuid, bank text, finished boolean, created timestamptz);
    create table study.attempts(owner uuid, bank text, question text, answer jsonb, correct boolean, source text, received_at timestamptz);
    create table study.mistakes(owner uuid, bank text, mastery int);
    insert into study.members values
      ('00000000-0000-0000-0000-000000000001','admin','Admin',true),
      ('00000000-0000-0000-0000-000000000002','alice','Alice',false),
      ('00000000-0000-0000-0000-000000000003','bob','Bob',false);
    insert into study.banks values ('a','A');
    insert into study.sessions values ('00000000-0000-0000-0000-000000000002','a',true,now());
    insert into study.attempts values
      ('00000000-0000-0000-0000-000000000002','a','q1','["A"]',true,'recorded',now()),
      ('00000000-0000-0000-0000-000000000002','a','q1','["B"]',false,'recorded',now()),
      ('00000000-0000-0000-0000-000000000002','a','q2','[]',false,'exam_final',now()),
      ('00000000-0000-0000-0000-000000000002','old','q3','["A"]',true,'legacy_snapshot',now());
    insert into study.mistakes values ('00000000-0000-0000-0000-000000000002','a',1);
    grant usage on schema study to service_role;
    grant select on all tables in schema study to service_role;
  `);
  await db.exec(readFileSync("supabase/migrations/20261222100617_admin_stats.sql","utf8"));
  await db.exec("set role authenticated");
  await assert.rejects(db.query("select public.study_admin_stats('00000000-0000-0000-0000-000000000001')"),/permission denied/);
  await db.exec("set role service_role");
  await assert.rejects(db.query("select public.study_admin_stats('00000000-0000-0000-0000-000000000002')"),/管理员权限/);
  await assert.rejects(db.query("select public.study_admin_stats(null)"),/管理员权限/);
  const result=(await db.query("select public.study_admin_stats('00000000-0000-0000-0000-000000000001') v")).rows[0].v;
  assert.equal(result.length,2);
  assert.deepEqual(result[1].banks,[]);
  const a=result[0].banks.find(b=>b.id==="a");
  assert.equal(a.answered,2); assert.equal(a.correct,1); assert.equal(a.unique,1); assert.equal(a.week,2);
  assert.equal(a.sessions,1); assert.equal(a.finished,1); assert.equal(a.mistakes,1);
  assert.equal(result[0].banks.find(b=>b.id==="old").week,0);
});
