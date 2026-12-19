import {api, type Bank} from "./api";
import {useEffect, useState} from "react";
import "./unit-study.css";

type Topic = {title:string; note?:string; children:Topic[]};
type Guide = {shared:Topic[]} & Record<`ch${number}`,Topic>;

// Each row contains a short synthesis and an unscored transfer exercise.
const cards = [
  ["理论创新要回应中国实际和时代问题。两个结合分别指向中国具体实际和中华优秀传统文化。","题干问首次提出马克思主义中国化命题，应选哪次会议？","六届六中全会","党的七大","抓住「提出命题」对应 1938 年。1945 年七大对应毛泽东思想确立为党的指导思想。"],
  ["实事求是、群众路线、独立自主构成毛泽东思想活的灵魂。先辨材料强调的是事实、群众还是自主决策。","把群众分散的意见集中起来，再交给群众检验，突出哪一方面？","实事求是","群众路线","「从群众中来，到群众中去」是关键。若强调调查客观情况、按规律办事，才侧重实事求是。"],
  ["从半殖民地半封建社会的国情出发，串起革命对象、动力、领导权和道路。","材料说农民人数多、作用大，问他们在革命动力中的地位。","主力军","领导阶级","看问的是力量大小还是领导权。农民是主力军，无产阶级掌握领导权。"],
  ["过渡时期以社会主义工业化为主体，同时改造农业、手工业和资本主义工商业。","某企业通过公私合营逐步改变所有制，体现哪条改造道路？","互助合作","和平赎买","公私合营指向资本主义工商业的和平赎买。互助组、初级社、高级社是农业改造的线索。"],
  ["初步探索强调调动一切积极因素。处理社会矛盾，先分性质，再选方法。","群众之间因利益分配产生一般分歧，应采取哪种方法？","民主的方法","专政的方法","一般利益分歧属于人民内部矛盾，宜说服、教育和讨论。专政的方法针对敌我矛盾。"],
  ["联系时代条件看理论发展。依次把握邓小平理论的形成、「三个代表」重要思想、科学发展观和新时代的新篇章。","题干问中国特色社会主义理论体系的开篇之作，应选什么？","毛泽东思想","邓小平理论","先圈定范围。「中国化时代化的第一个重大理论成果」指毛泽东思想，「中国特色社会主义理论体系」的开篇指邓小平理论。"],
  ["围绕什么是社会主义、怎样建设社会主义，理解解放和发展生产力与最终实现共同富裕的关系。","材料强调允许部分地区先发展，问社会主义本质规定的最终目标。","部分地区先富","共同富裕","「最终」问目标。先富是带动后富的途径，不能把阶段安排当成最终目标。"],
  ["把先进生产力的发展要求、先进文化的前进方向和最广大人民的根本利益联系起来理解。","题干问发展先进生产力和先进文化的最终落脚点。","最广大人民的根本利益","先进生产力的发展要求","「为了谁」指向人民利益。生产力侧重物质基础，不能替代利益归属。"],
  ["科学发展观的第一要义是发展，核心立场是以人为本，基本要求是全面协调可持续，根本方法是统筹兼顾。","材料谈兼顾城乡、区域和不同群体利益，问根本方法。","全面协调可持续","统筹兼顾","「怎样兼顾各方」问方法。若问发展应达到什么要求，选全面协调可持续。"]
];

function Tree({node}:{node:Topic}) {
  return <>{node.note && <p>{node.note}</p>}
    {!!node.children.length && <ul>{node.children.map((t,i)=>
      <li key={i}>{t.children.length ? <strong>{t.title}</strong> : t.title}<Tree node={t}/></li>
    )}</ul>}</>;
}

export function UnitStudy({id}:{id:string}) {
  const [data,setData]=useState<Guide>();
  const [failed,fail]=useState(false);
  const [answer,choose]=useState<number>();
  const [open,show]=useState(true);
  useEffect(()=>{
    const abort=new AbortController();
    fetch("./maogai-2023.json",{signal:abort.signal}).then(r=>r.json()).then(setData)
      .catch(()=>{if(!abort.signal.aborted) fail(true)});
    return ()=>abort.abort();
  },[]);
  if(!data) return <p>{failed?"导图未加载，请刷新重试。仍可直接测验。":"正在读取本章导图…"}</p>;
  const chapter=data[id as keyof Omit<Guide,"shared">];
  const n=Number(id.slice(2));
  if(!chapter || !cards[n]) return <p>此单元尚未核对导图。</p>;
  const [key,question,a,b,why]=cards[n];
  const recall=chapter.children.at(-1)!;
  return <section className="unitStudy">
    <small>单元导学 · 2023 版</small>
    <h2>{chapter.title}</h2>
    <button aria-expanded={open} onClick={()=>show(!open)}>{open?"合上框架，试着回想":"展开框架，核对要点"}</button>
    {open && <>
      <p>{key}</p>
      <div className="studyBranches">
        {chapter.children.slice(0,-1).map(t=>
          <details key={t.title}>
            <summary>{t.title}<span>{t.children.slice(0,2).map(v=>v.title.replace(/^★ /,"").split(/[：（]/)[0]).join(" · ")}</span></summary>
            <Tree node={t}/>
          </details>)}
      </div>
    </>}
    <details open={!open}><summary>{recall.title}</summary><Tree node={recall}/></details>
    <div className="studyCheck">
      <small>换个问法 · 自编辨析，不计分</small>
      <p>{question}</p>
      {[a,b].map((v,i)=><button key={v} aria-pressed={answer===i} onClick={()=>choose(i)}>{v}</button>)}
      <div aria-live="polite">{answer!==undefined && <p><strong>{answer===n%2?"答对了":"再辨一辨"} · {n%2?b:a}</strong><br/>{why}</p>}</div>
    </div>
    <Drill n={n}/>
    <details><summary>全书复习 · 结束语、考前串联与原图说明</summary>
      {data.shared.map(t=><details key={t.title}><summary>{t.title}</summary><Tree node={t}/></details>)}
    </details>
  </section>;
}

// True statements, a deliberately altered statement, its correction, and a two-part case.
const drills=[
 ["两个结合的对象","中国具体实际","中华优秀传统文化","世界各国的具体实际","世界各国 → 中国。关注国情的归属。","村里结合当地水土发展种植业，并借用传统民本思想说明惠民政策。","结合当地水土体现立足中国具体实际。","借用民本思想体现从中华优秀传统文化中汲取智慧。"],
 ["活的灵魂","实事求是","群众路线","统一战线","统一战线 → 独立自主。统一战线属于三大法宝。","调查组实地测量产量，随后把村民意见整理成方案，交村民讨论。","实测产量说明从客观事实出发，体现实事求是。","收集意见再交群众讨论，体现群众路线。"],
 ["新民主主义革命的三大法宝","统一战线","武装斗争","独立自主","独立自主 → 党的建设。独立自主属于活的灵魂。","革命力量广泛团结各界抗敌，同时加强基层党组织建设。","广泛团结各界是建立统一战线，扩大革命力量。","加强基层党组织体现党的建设，为革命提供组织保证。"],
 ["三大改造的对象","农业和手工业","资本主义工商业","社会主义工业化","社会主义工业化是主体，不是改造对象。第三项应删去。","农户从互助组逐步走向高级社，私营企业则逐步实行公私合营。","农户组织形式的变化体现农业合作化、逐步过渡。","公私合营体现对资本主义工商业进行和平赎买。"],
 ["处理人民内部思想分歧的方法","讨论","说服教育","以专政手段强制解决","强制解决 → 民主协商。不能把内部思想分歧当作敌我矛盾。","职工对福利分配有不同看法，工厂召开座谈会说明情况并协商。","福利分配的一般分歧属于人民内部矛盾。","座谈、说明和协商体现用民主方法处理分歧。"],
 ["中国特色社会主义理论体系的组成部分","邓小平理论","科学发展观","毛泽东思想","毛泽东思想可改为「三个代表」重要思想。还包括习近平新时代中国特色社会主义思想。","展览前厅讨论怎样建设社会主义，后厅集中展示实现什么样的发展、怎样发展。","前厅对应邓小平理论，首要问题还包括什么是社会主义。","后厅的问题对应科学发展观，重点在发展目的与方式。"],
 ["社会主义本质的内容","解放和发展生产力","消灭剥削、消除两极分化","最终达到同步富裕","同步 → 共同。共同富裕不要求同时、同等富裕。","某地改革体制激发生产活力，先富地区再帮助薄弱地区发展。","改革释放活力体现解放和发展生产力。","先富带动后富指向最终实现共同富裕。"],
 ["「三个代表」重要思想的核心观点","代表中国先进生产力的发展要求","代表中国先进文化的前进方向","代表少数群体的特殊利益","少数群体的特殊利益 → 中国最广大人民的根本利益。","社区推动技术创新，并把新增收益用于改善居民养老服务。","技术创新促进生产力发展，体现先进生产力的发展要求。","改善养老服务说明发展成果惠及人民，体现最广大人民的根本利益。"],
 ["科学发展观的正确对应","第一要义是推动经济社会发展","核心立场是以人为本","根本方法是全面协调可持续","根本方法 → 基本要求。根本方法是统筹兼顾。","规划优先解决居民就医难，同时协调城乡医疗资源配置。","从居民需要出发体现以人为本的核心立场。","协调城乡资源说明运用统筹兼顾的根本方法。"]
];

function CaseStudy({n}:{n:number}) {
  const [,,,,,story,first,second]=drills[n];
  return <details><summary>材料分析 · 自编两问</summary>
    <p>{story}</p>
    <p>圈出两处动作或变化。每问按「材料证据 → 原理 → 解释」作答。</p>
    {["前一处做法或主题","后一处做法或主题"].map((part,i)=>
      <label key={part}>第{i+1}问 · {part}体现什么？为什么？
        <textarea rows={3} placeholder="写下线索和对应原理"/>
      </label>)}
    <details><summary>参考得分点 · 非官方评分标准</summary>
      <p>第一问 · {first}</p><p>第二问 · {second}</p>
    </details>
  </details>;
}

function Drill({n}:{n:number}) {
  const [scope,a,b,c,fix]=drills[n];
  const options=[a,b,c];
  const [marks,mark]=useState<Record<number,boolean>>({});
  return <>
    <details><summary>多选 · 逐项辨别归属（自编）</summary>
      <p>哪些符合「{scope}」？每项独立判断，选项不一定列全。</p>
      {[0,1,2].map(j=>{
        const i=(n+j)%3;
        return <div key={i}><p>{options[i]}</p>
          {[true,false].map(v=><button key={String(v)} aria-pressed={marks[i]===v}
            onClick={()=>mark({...marks,[i]:v})}>{v?"符合":"不符"}</button>)}
          {i in marks && (marks[i]===(i!==2)?"判断正确":"再看范围")}
        </div>;
      })}
      {Object.keys(marks).length===3 && <p>应选「{a}」「{b}」。{fix}</p>}
    </details>
    <details><summary>判断 · 找出偷换并改正（自编）</summary>
      <p>「{c}」属于「{scope}」。这句话成立吗？试着只改一处。</p>
      <details><summary>核对改法</summary>不成立。{fix}</details>
    </details>
    <CaseStudy n={n}/>
  </>;
}

type Question={type:string;stem:string;options:string[];answer:string[]};
export function ExamStudy({bank}:{bank:Bank}){
  const [paper,setPaper]=useState<Question[]>([]);
  const [answers,setAnswers]=useState<Record<number,string[]>>({});
  const [done,submit]=useState(false);
  const [error,setError]=useState(false);
  const [loading,setLoading]=useState(false);
  const [inventory,setInventory]=useState<number[]>([]);
  const types=["single","multi","judge"];
  const targets=[40,20,40];
  async function start(){
    setLoading(true);
    try{
      const units=await Promise.all(bank.units.map(unit=>
        api<Question[]>("memorize",{bank:bank.id,unit:unit.id})
      ));
      const pool=Array.from(new Map(units.flat().map(q=>[q.stem.trim(),q])).values());
      if(!pool.length || pool.some(q=>!q.answer?.length)) throw Error("题库不完整");
      setInventory(types.map(t=>pool.filter(q=>q.type===t).length));
      for(let i=pool.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        [pool[i],pool[j]]=[pool[j],pool[i]];
      }
      setPaper(types.flatMap((t,i)=>pool.filter(q=>q.type===t).slice(0,targets[i])));
      setAnswers({});submit(false);setError(false);
    } catch {setError(true)} finally {setLoading(false)}
  }
  const matches=(i:number)=>paper[i].answer.slice().sort().join()===answers[i]?.slice().sort().join();
  return <section className="unitStudy">
    <h2>毛概 · 100 分题型专项</h2>
    <p>单选 40 × 1 分，多选 20 × 1 分，判断 40 × 0.5 分，材料分析 1 题两问共 20 分。</p>
    <p>按当前题库去重抽题，缺题不重复补齐。缺 1 道材料原题，另附自编材料。</p>
    <p>建议先做材料，至少留 10 分钟。正式时限、多选漏选计分和倒扣规则未确认。仅核对答案，不折算成绩，不写入历史，离开即清空。</p>
    <CaseStudy n={8}/>
    {!paper.length && <button disabled={loading} onClick={start}>{loading?"正在读取题库…":"抽取客观题"}</button>}
    {!!inventory.length && <p>共抽取 {paper.length} 题。{inventory.map((count,i)=>
      <span key={i}>{["单选","多选","判断"][i]}库存 {count}，抽取 {Math.min(count,targets[i])}，缺 {Math.max(0,targets[i]-count)} 题。 </span>
    )}</p>}
    {error && <p>题库读取失败，请重试。</p>}
    {paper.map((q,i)=><details key={i}>
      <summary>{i+1} · {q.type==="single"?"单选":q.type==="multi"?"多选":"判断"} · {done?(matches(i)?"一致":"待核对"):answers[i]?.join("")||"未答"}　{q.stem}</summary>
      {q.options.map((v,j)=>{
        const k="ABCDEFGH"[j],picked=answers[i]||[];
        return <button key={k} disabled={done} aria-pressed={picked.includes(k)} onClick={()=>setAnswers({...answers,[i]:q.type!=="multi"?[k]:picked.includes(k)?picked.filter(x=>x!==k):[...picked,k]})}>{k} · {v}</button>;
      })}
      {done && <p>作答 {answers[i]?.join("")||"未答"} · 原库答案 {q.answer.join("")}</p>}
    </details>)}
    {!!paper.length && (done?<p>答案完全一致 {paper.filter((_,i)=>matches(i)).length} / {paper.length}，展开各题核对。</p>:<button onClick={()=>submit(true)}>提交核对（已答 {Object.values(answers).filter(a=>a.length).length} / {paper.length}）</button>)}
  </section>
}
