import {useEffect,useRef,useState} from "react";
import rawPapers from "./listeningData.json";
import {api, type Home, type Run} from "./api";
import {
  LISTENING_BANK, countCorrect, formatTime, letter, listeningQuestionId, questionsFor,
  secondsRemaining, type ListeningPaper, type Responses,
} from "./listeningExamCore";
import "./listeningExam.css";

const papers:ListeningPaper[] = rawPapers;
const sectionLabels:Record<string,string> = {A:"A · 长对话",B:"B · 听力短文",C:"C · 讲座或讲话"};
type Attempt={id:string;paperId:string;answers:Responses;date:string;cloudId?:string;synced?:boolean};
const audioUrl=(id:string)=>import.meta.env.BASE_URL+"listening/"+id+".mp3";
function readAttempts(uid:string):Attempt[]{
  try {
    const value=JSON.parse(localStorage.getItem("toExcellence.listening.v1."+uid)||"[]");
    return Array.isArray(value)?value.filter(a=>a&&papers.some(p=>p.id===a.paperId)&&a.answers&&typeof a.id==="string"):[];
  } catch {return []}
}
export default function ListeningExam({uid,home}:{uid:string;home:Home}){
  const [paperId,setPaperId]=useState(papers[0].id);
  const paper=papers.find(p=>p.id===paperId)!;
  const [phase,setPhase]=useState<"ready"|"starting"|"exam"|"interrupted"|"review">("ready");
  const [answers,setAnswers]=useState<Responses>({});
  const [elapsed,setElapsed]=useState(0),[duration,setDuration]=useState(0);
  const [ready,setReady]=useState(false),[err,setErr]=useState("");
  const [attempt,setAttempt]=useState<Attempt|null>(null);
  const [history,setHistory]=useState(()=>readAttempts(uid));
  const [syncing,setSyncing]=useState(false),[syncError,setSyncError]=useState("");
  const audio=useRef<HTMLAudioElement>(null);
  const active=useRef(false),finished=useRef(false),responseRef=useRef<Responses>({});
  const cloudBusy=useRef(false);
  const started=useRef(false);
  const currentPaper=useRef(paper);
  currentPaper.current=paper;
  useEffect(()=>{setReady(false);setDuration(0);setErr("");},[paperId]);
  useEffect(()=>{
    const t=setInterval(()=>{if(active.current && audio.current)setElapsed(audio.current.currentTime)},150);
    const handle=(event:BeforeUnloadEvent)=>{if(active.current){event.preventDefault();event.returnValue=""}};
    window.addEventListener("beforeunload",handle);
    return()=>{clearInterval(t);window.removeEventListener("beforeunload",handle);active.current=false;audio.current?.pause()};
  },[]);
  function remember(entry:Attempt){
    const prev=readAttempts(uid),next=[entry,...prev.filter(a=>a.id!==entry.id)].slice(0,30);
    setHistory(next);
    setAttempt(entry);
    try{localStorage.setItem("toExcellence.listening.v1."+uid,JSON.stringify(next));}catch{setSyncError("浏览器未能保存本地复盘记录。")}
  }
  async function syncResult(entry:Attempt){
    if(entry.synced||cloudBusy.current)return;
    cloudBusy.current=true;setSyncing(true);setSyncError("");
    try{
      const selected=papers.find(p=>p.id===entry.paperId)!;
      const plan=home.plans.find(p=>p.bank===LISTENING_BANK&&p.name===selected.name);
      if(!plan)throw new Error("听力卷同步方案尚未加载，刷新后可重试。");
      let run=entry.cloudId?await api<Run>("get",{id:entry.cloudId}):await api<Run>("start",{bank:LISTENING_BANK,mode:"exam",plan:plan.id});
      if(run.bank!==LISTENING_BANK || run.items.length!==25)throw new Error("云端练习范围不一致，未写入。");
      const index=Object.fromEntries(questionsFor(selected).map(q=>[listeningQuestionId(selected.id,q.number),q.number]));
      if(run.items.some(q=>!index[q.id]))throw new Error("云端题目与音频版本不一致，未写入。");
      // Do not change an unrelated or conflicting in-progress examination.
      const matches=(r:Run)=>r.items.every(q=>{
        const expected=entry.answers[index[q.id]];
        const actual=r.answers[q.id]||[];
        return actual.length===0 || (actual.length===1&&actual[0]===expected);
      });
      if(!matches(run))throw new Error("已有不同的云端未完成记录，当前结果仅保存在本机。");
      const linked={...entry,cloudId:run.id};
      remember(linked);
      if(!run.finished){
        const events=run.items.flatMap((q,pos)=>{
          const picked=entry.answers[index[q.id]];
          return [{op:"move",pos,eventId:entry.id+"-m"+pos,occurredAt:entry.date},
            {op:"answer",question:q.id,answer:picked?[picked]:[],eventId:entry.id+"-a"+pos,occurredAt:entry.date}];
        });
        const reply=await api<Run & {acknowledged?:string[];rejected?:string[]}>("sync",{id:run.id,events});
        if(reply.rejected?.length)throw new Error("云端已结束，未完整同步；本机保留成绩。");
        run=await api<Run>("finish",{id:run.id});
      }
      if(!run.finished || !run.items.every(q=>JSON.stringify(run.answers[q.id]||[])===JSON.stringify(entry.answers[index[q.id]]?[entry.answers[index[q.id]]]:[])))throw new Error("云端未确认全部作答，本机成绩已保留。");
      remember({...linked,synced:true});
    }catch(e){setSyncError(e instanceof Error?e.message:"云端同步失败，本机已保留成绩。")}
    finally{setSyncing(false);cloudBusy.current=false}
  }
  function finish(){
    if(finished.current || !started.current)return;
    finished.current=true;active.current=false;audio.current?.pause();
    const entry={id:crypto.randomUUID(),paperId:currentPaper.current.id,answers:{...responseRef.current},date:new Date().toISOString()};
    remember(entry);setPhase("review");void syncResult(entry);
  }
  function abort(){
    active.current=false;started.current=false;finished.current=false;
    audio.current?.pause();if(audio.current) audio.current.currentTime=0;
    responseRef.current={};setAnswers({});setElapsed(0);setAttempt(null);setErr("");setSyncError("");setPhase("ready");
  }
  function start(){
    const player=audio.current;if(!player||active.current)return;
    finished.current=false;started.current=true;active.current=true;
    responseRef.current={};setAnswers({});setAttempt(null);setElapsed(0);setErr("");setSyncError("");setPhase("starting");
    if(player.readyState>0)player.currentTime=0;
    // Must originate from a click. Actual media includes 45s silent pre-roll.
    void player.play().then(()=>{if(active.current)setPhase("exam")}).catch(()=>{
      active.current=false;started.current=false;setPhase("ready");
      setErr("音频未能开始，请检查网络和静音设置，重新点击开始考试。");
    });
  }
  function pick(number:number,value:string){
    if(!active.current||phase!=="exam")return;
    const next={...responseRef.current,[number]:value};responseRef.current=next;setAnswers(next);
  }
  function openHistory(entry:Attempt){
    if(syncing)return;
    setPaperId(entry.paperId);setAttempt(entry);setAnswers(entry.answers);responseRef.current=entry.answers;
    setSyncError("");setPhase("review");
  }
  const qs=questionsFor(paper);
  const selectedCount=Object.keys(answers).length;
  const score=countCorrect(paper,answers);
  const remaining=secondsRemaining(elapsed);
  const resumeReady=phase==="ready";
  return <div className="listening-exam">
    <audio key={paper.id} ref={audio} src={audioUrl(paper.id)} preload="auto"
      onLoadedMetadata={(e)=>{setDuration(e.currentTarget.duration)}}
      onCanPlay={()=>setReady(true)}
      onTimeUpdate={e=>setElapsed(e.currentTarget.currentTime)}
      onEnded={finish}
      onError={()=>{setReady(false);setErr("音频加载失败，请检查网络后刷新或切换试卷。");if(active.current){active.current=false;setPhase("interrupted")}}}
      onPause={e=>{if(active.current&&!e.currentTarget.ended && e.currentTarget.currentTime < e.currentTarget.duration-0.3){
        active.current=false;setPhase("interrupted");setErr("音频被系统中断。本次不会自动重播，可按已答交卷或重新开始。");
      }}} />
    {resumeReady&&<>
      <section className="panel listen-header"><div className="kicker">ENGLISH LISTENING · MOCK EXAM</div>
        <h1>英语听力模拟考试</h1>
        <p>三套原创四、六级风格模拟题，难度偏四级至六级基础。长对话、短文与讲话共 25 道单选。</p>
        <div className="listen-rules"><span>45 秒审题</span><span>音频自动开始</span><span>仅播放一次</span><span>结束自动交卷</span></div>
        <div className="listen-paper-grid">{papers.map(p=><button type="button" className={"listen-paper "+(p.id===paper.id?"chosen":"")} key={p.id} onClick={()=>{setReady(false);setPaperId(p.id)}} disabled={p.id===paper.id}>
          <strong>{p.name}</strong><small>{p.subtitle} · 25题</small>{history.some(a=>a.paperId===p.id)&&<small>最近成绩 {countCorrect(p,history.find(a=>a.paperId===p.id)!.answers)}/25</small>}
        </button>)}</div>
        <p className="listen-note">点击开始后，全卷选项立即显示。前 45 秒音频为静音审题时间，随后连续播放，无需再点击。请提前戴好耳机，保持当前页面。题干随音频读出，考试中不显示原文或答案；最后会留十余秒检查，结束自动判分。</p>
        <button className="primary" onClick={start}> {ready?"开始考试 · "+(duration?formatTime(duration):"45秒审题"):"开始考试 · 载入后计时"}</button>
        {err&&<p role="alert" className="listen-error">{err}</p>}
        <small className="listen-note">音频为双声线合成录音，原创材料，非官方历年真题。成绩同步至现有题库，若网络异常保留本机成绩。</small>
      </section>
      {history.length>0&&<section className="panel"><h2>最近本机模考记录</h2>{history.map(a=>{
        const p=papers.find(p=>p.id===a.paperId)!;return <button className="history" key={a.id} onClick={()=>openHistory(a)}>{p.name} · {countCorrect(p,a.answers)}/25 · {new Date(a.date).toLocaleString("zh-CN")} {a.synced?"已同步":"本机"}</button>
      })}</section>}
    </>}
    {phase==="starting"&&<section className="panel" role="status"><h2>正在启动音频</h2><p>音频开始播放后才计入45秒审题时间。</p><button onClick={abort}>取消</button></section>}
    {(phase==="exam"||phase==="interrupted")&&<>
      <div className="panel listen-status" aria-live="polite">
        <div><b>{paper.name}</b><div>{phase==="interrupted"?"播放中断":remaining>0?"审题倒计时 "+remaining+" 秒":"正在播放 · 请听题"}</div></div>
        <div className="listen-right"><b>已答 {selectedCount}/25</b><small>剩余 {formatTime(duration-elapsed)}</small></div>
        <progress max={duration||1} value={elapsed}/>
        <div className="listen-actions"><button disabled={phase==="exam"&&remaining>0} onClick={()=>{if(confirm("确认交卷？未答题计为错误。"))finish()}}>交卷</button><button onClick={()=>{if(confirm("退出本次模考？当前作答将不计成绩。"))abort()}}>退出</button></div>
        {err&&<p role="alert" className="listen-error">{err}</p>}
      </div>
      {paper.segments.map((segment,i)=><section className="panel listen-part" key={i}>
        {(i===0||paper.segments[i-1].section!==segment.section)&&<h2>{sectionLabels[segment.section]}</h2>}
        <div className="kicker">Questions {segment.questions[0].number}–{segment.questions.at(-1)!.number}</div>
        {segment.questions.map(q=><fieldset className="listen-question" key={q.number}>
          <legend>Question {q.number}</legend>
          {q.options.map((option,i)=><label className={"listen-option "+(answers[q.number]===letter(i)?"picked":"")} key={i}>
            <input type="radio" name={"q"+q.number} checked={answers[q.number]===letter(i)} disabled={phase!=="exam"} onChange={()=>pick(q.number,letter(i))}/><b>{letter(i)}.</b><span>{option}</span>
          </label>)}
        </fieldset>)}
      </section>)}
    </>}
    {phase==="review"&&<section className="panel listen-result">
      <div className="kicker">考试结束 · {paper.name}</div><h1>{score} / {qs.length}</h1><p>正确率 {Math.round(100*score/qs.length)}% · 未答 {qs.length-selectedCount} 题</p>
      <p role="status">{syncing?"正在将成绩同步至云端…":attempt?.synced?"成绩已同步至云端":"成绩保留在本机"}</p>
      {syncError&&<p role="alert" className="listen-error">{syncError}</p>}
      {!attempt?.synced&&!syncing&&attempt&&<button onClick={()=>void syncResult(attempt)}>重试同步</button>}
      <div className="listen-rules">{["A","B","C"].map(section=>{const q=paper.segments.filter(s=>s.section===section).flatMap(s=>s.questions);return <span key={section}>{sectionLabels[section]} {q.filter(x=>answers[x.number]===x.answer).length}/{q.length}</span>})}</div>
      <button className="primary" disabled={syncing} onClick={abort}>返回试卷选择</button>
      {paper.segments.map((s,i)=><div className="listen-review-group" key={i}>
        <h3>{sectionLabels[s.section]} · {s.title}</h3>
        <details><summary>展开听力原文</summary>{s.turns.map((x,i)=><p key={i}><b>{x.voice==="woman"?"W":"M"}: </b>{x.text}</p>)}</details>
        {s.questions.map(q=><div className={"listen-review "+(answers[q.number]===q.answer?"good":"bad")} key={q.number}>
          <strong>{q.number}. {q.stem}</strong><p>你的答案：{answers[q.number]||"未答"} · 正确答案：{q.answer} — {q.options[q.answer.charCodeAt(0)-65]}</p><small>{q.explanation}</small>
        </div>)}
      </div>)}
      <details><summary>音频来源与制作说明</summary><p>原创试题与脚本，Piper TTS 合成。LJ Speech 训练数据为公有领域，Joe 训练数据为 CC0；声音模型来自 rhasspy/piper-voices。仅作学习使用。</p></details>
    </section>}
  </div>
}
