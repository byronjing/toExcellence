import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {stripTypeScriptTypes} from "node:module";
const mod=await import("data:text/javascript;base64,"+Buffer.from(stripTypeScriptTypes(readFileSync("src/listeningExamCore.ts","utf8"))).toString("base64"));
const papers=JSON.parse(readFileSync("src/listeningData.json","utf8"));
test("three original complete listening mock papers",()=>{
 assert.equal(papers.length,3);
 for(const p of papers){
  assert.equal(p.segments.length,7);
  const qs=mod.questionsFor(p);
  assert.deepEqual(qs.map(q=>q.number),Array.from({length:25},(_,i)=>i+1));
  assert.deepEqual(["A","B","C"].map(s=>p.segments.filter(g=>g.section===s).flatMap(g=>g.questions).length),[8,7,10]);
  for(const g of p.segments){
   assert.ok(g.turns.length&&g.turns.every(t=>["woman","man"].includes(t.voice)&&t.text.length>10));
   if(g.section==="A")assert.equal(new Set(g.turns.map(t=>t.voice)).size,2);
   for(const q of g.questions){
    assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);
    assert.match(q.answer,/^[ABCD]$/);assert.ok(q.explanation.length);
   }
  }
  const answers=Object.fromEntries(qs.map(q=>[q.number,q.answer]));
  assert.equal(mod.countCorrect(p,answers),25);
  assert.equal(mod.countCorrect(p,{}),0);
  answers[1]=mod.letter((answers[1].charCodeAt(0)-65+1)%4);
  assert.equal(mod.countCorrect(p,answers),24);
  assert.equal(new Set(qs.map(q=>mod.listeningQuestionId(p.id,q.number))).size,25);
 }
});
test("preview boundary matches the 45-second media pre-roll",()=>{
 assert.equal(mod.secondsRemaining(0),45);
 assert.equal(mod.secondsRemaining(44.1),1);
 assert.equal(mod.secondsRemaining(45),0);
 assert.equal(mod.secondsRemaining(500),0);
});
