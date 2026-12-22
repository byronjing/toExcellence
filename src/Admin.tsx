import { useEffect, useState } from "react";
import { api, db, go, types, type Home } from "./api";
type RequestRow = {
  username: string;
  name: string;
  reason: string;
  state: string;
};
const labels: Record<string, string> = {
  pending: "待审批",
  processing: "审批中",
  approved: "已通过",
  rejected: "已驳回",
};
export default function Admin({
  home,
  refresh,
}: {
  home: Home;
  refresh: () => void;
}) {
  const [rows, setRows] = useState<RequestRow[]>([]),
    [msg, note] = useState(""),
    [busy, setBusy] = useState(false),
    [file, setFile] = useState<any>(null),
    [preview, setPreview] = useState(""),
    [bank, setBank] = useState(home.banks[0]?.id || "");
  const b = home.banks.find((x) => x.id === bank);
  async function load() {
    setRows(await api<RequestRow[]>("requests"));
  }
  useEffect(() => {
    load().catch((e) => note(e.message));
  }, []);
  async function task(fn: () => Promise<void>) {
    setBusy(true);
    note("");
    try {
      await fn();
    } catch (e) {
      note((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <h1>管理后台</h1>
      <section className="panel"><h2>学习数据</h2><p>查看普通用户的学习进度、作答量及正确率。</p><button onClick={() => go("admin/stats")}>查看学习数据</button></section>
      {msg && (
        <div className="notice" role="status">
          {msg}
        </div>
      )}
      <fieldset disabled={busy}>
        <section className="panel">
          <h2>账号审批</h2>
          {!rows.length && <p>暂无申请。</p>}
          {rows.map((r) => (
            <article className="request" key={r.username}>
              <b>
                {r.name} · {r.username}
              </b>
              <small>{labels[r.state]}</small>
              <p>{r.reason}</p>
              {["pending", "processing"].includes(r.state) && (
                <div className="actions">
                  {(r.state === "processing"
                    ? ["approve"]
                    : ["approve", "reject"]
                  ).map((op) => (
                    <button
                      key={op}
                      onClick={() =>
                        task(async () => {
                          await api(op, { username: r.username });
                          await load();
                        })
                      }
                    >
                      {op === "approve" ? "批准" : "驳回"}
                    </button>
                  ))}
                </div>
              )}
            </article>
          ))}
        </section>
        <section className="panel">
          <h2>直接创建普通账号</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const f = e.currentTarget;
              task(async () => {
                await api("direct", Object.fromEntries(new FormData(f)));
                f.reset();
                note("账号已创建");
              });
            }}
          >
            <div className="fields">
              <label>
                用户名
                <input required name="username" pattern="[a-zA-Z0-9_]{3,32}" />
              </label>
              <label>
                姓名
                <input required name="name" />
              </label>
              <label>
                密码
                <input
                  required
                  name="password"
                  minLength={8}
                  type="password"
                  autoComplete="new-password"
                />
              </label>
            </div>
            <button>创建账号</button>
          </form>
        </section>
        <section className="panel">
          <h2>导入 JSON 题库</h2>
          <a href="./bank-template.json" download>
            下载 JSON 模板
          </a>
          <label>
            选择题库文件
            <input
              type="file"
              accept=".json,application/json"
              onChange={(e) => {
                const f = e.target.files?.[0];
                setFile(null);
                setPreview("");
                if (f)
                  task(async () => {
                    const data = JSON.parse(await f.text());
                    const r = await api<{ added: number; updated: number }>(
                      "preview",
                      data,
                    );
                    const counts: Record<string, number> = {
                      single: 0,
                      multi: 0,
                      judge: 0,
                    };
                    data.units.forEach((u: { questions: { type: string }[] }) =>
                      u.questions.forEach((q) => counts[q.type]++),
                    );
                    setFile(data);
                    setPreview(
                      data.name +
                        " · " +
                        data.units.length +
                        " 个单元 · " +
                        Object.entries(counts)
                          .map(([k, v]) => types[k] + " " + v)
                          .join(" / ") +
                        " · 新增 " +
                        r.added +
                        " · 更新 " +
                        r.updated,
                    );
                  });
              }}
            />
          </label>
          {preview && (
            <>
              <p>{preview}</p>
              <button
                onClick={() =>
                  task(async () => {
                    await api("import", file);
                    setPreview("");
                    setFile(null);
                    refresh();
                    note("题库已发布");
                  })
                }
              >
                确认发布
              </button>
            </>
          )}
        </section>
        <section className="panel">
          <h2>发布组卷方案</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              task(async () => {
                await api("plan", {
                  name: f.get("name"),
                  bank,
                  units: f.getAll("unit"),
                  minutes: Number(f.get("minutes")),
                  counts: Object.fromEntries(
                    Object.keys(types).map((k) => [k, Number(f.get(k))]),
                  ),
                });
                refresh();
                note("组卷方案已发布");
              });
            }}
          >
            <div className="fields">
              <label>
                方案名称
                <input required name="name" />
              </label>
              <label>
                覆盖题库
                <select value={bank} onChange={(e) => setBank(e.target.value)}>
                  {home.banks.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <label>抽题单元</label>
            <div className="unitchecks" key={bank}>
              {b?.units.map((u) => (
                <label key={u.id}>
                  <input
                    name="unit"
                    type="checkbox"
                    value={u.id}
                    defaultChecked
                  />
                  {u.name}
                </label>
              ))}
            </div>
            <div className="fields">
              {Object.entries(types).map(([k, v]) => (
                <label key={k}>
                  {v}数量
                  <input
                    type="number"
                    name={k}
                    min="0"
                    required
                    defaultValue={0}
                  />
                </label>
              ))}
              <label>
                时长（分钟）
                <input
                  name="minutes"
                  type="number"
                  min="1"
                  max="360"
                  defaultValue={25}
                  required
                />
              </label>
            </div>
            <button>发布方案</button>
          </form>
        </section>
      </fieldset>
    </>
  );
}

type StudyBankStats = {
  id: string; name: string; answered: number; correct: number; unique: number;
  week: number; sessions: number; finished: number; mistakes: number; lastStudy: string | null;
};
type StudyMemberStats = { username: string; name: string; banks: StudyBankStats[] };
function totals(banks: StudyBankStats[]) {
  return banks.reduce((t, b) => ({
    answered: t.answered + b.answered, correct: t.correct + b.correct,
    unique: t.unique + b.unique, week: t.week + b.week, sessions: t.sessions + b.sessions,
    finished: t.finished + b.finished, mistakes: t.mistakes + b.mistakes,
    lastStudy: !t.lastStudy || (b.lastStudy && b.lastStudy > t.lastStudy) ? b.lastStudy : t.lastStudy,
  }), { answered: 0, correct: 0, unique: 0, week: 0, sessions: 0, finished: 0, mistakes: 0, lastStudy: null as string | null });
}
const pct = (a: number, n: number) => n ? (100*a/n).toFixed(1) + "%" : "—";
const studyDate = (s: string | null) => s ? new Date(s).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai", hour12: false }) : "暂无";
export function AdminStats() {
  const [members, setMembers] = useState<StudyMemberStats[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [bank, setBank] = useState("");
  const [order, setOrder] = useState("answered");
  const [detail, setDetail] = useState("");
  async function load() {
    setLoading(true); setError("");
    try {
      const { data, error } = await db.functions.invoke("admin-stats", { body: {} });
      if (error) {
        let message = "学习数据加载失败，请刷新重试";
        try { message = (await error.context.json()).error || message; } catch {}
        throw new Error(message);
      }
      if (!Array.isArray(data)) throw new Error("学习数据格式异常");
      setMembers(data);
    } catch (e) { setMembers([]); setError((e as Error).message); }
    finally { setLoading(false); }
  }
  useEffect(() => { void load(); }, []);
  const catalog = Array.from(new Map(members.flatMap(m => m.banks.map(b => [b.id,b.name] as const))).entries()).sort((a,b) => a[1].localeCompare(b[1], "zh-CN"));
  const rows = members.map(m => ({ ...m, stats: totals(m.banks.filter(b => !bank || b.id === bank)) }))
    .filter(m => (m.name + " " + m.username).toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a,b) => order === "name" ? a.name.localeCompare(b.name,"zh-CN") : order === "recent" ?
      (b.stats.lastStudy || "").localeCompare(a.stats.lastStudy || "") : order === "week" ? b.stats.week-a.stats.week :
      b.stats.answered-a.stats.answered);
  const sum = totals(rows.flatMap(m => m.banks.filter(b => !bank || b.id === bank)));
  const cards = [
    ["普通用户", rows.length], ["有练习记录", rows.filter(m => m.stats.sessions > 0).length],
    ["累计作答", sum.answered], ["近7天作答", sum.week], ["总体正确率", pct(sum.correct,sum.answered)],
    ["未掌握错题", sum.mistakes],
  ];
  const cell = { padding: "10px 12px", borderBottom: "1px solid var(--md-sys-color-outline-variant, #d9d9d9)", textAlign: "left" as const, whiteSpace: "nowrap" as const };
  const selected = rows.find(m => m.username === detail);
  return <>
    <h1>学习数据</h1>
    <div className="actions">
      <button onClick={() => go("admin")}>返回管理后台</button>
      <button onClick={load} disabled={loading}>刷新数据</button>
    </div>
    <p>仅管理员可见 · 统计已有的服务端刷题记录，不监控设备、在线时长或未同步的本地记录。</p>
    {loading ? <p role="status">正在加载学习数据…</p> : error ? <p role="alert" className="notice">{error}</p> : <>
      <section className="panel">
        <h2>学习概览</h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(120px,1fr))",gap:12}}>
          {cards.map(([label,value]) => <div key={label} style={{padding:16,borderRadius:12,background:"var(--md-sys-color-surface-container, #f2f2f2)"}}>
            <small>{label}</small><div style={{fontSize:26,fontWeight:650,marginTop:8}}>{value}</div>
          </div>)}
        </div>
        <p><small>正确率按已提交非空答案计算；近7天按服务器接收时间统计，不含历史补录。背题自评未产生作答记录时不计入。</small></p>
      </section>
      <section className="panel">
        <h2>用户学习明细</h2>
        <div className="fields">
          <label>搜索姓名或账号<input value={query} onChange={e => setQuery(e.target.value)} placeholder="搜索用户" /></label>
          <label>题库<select value={bank} onChange={e => setBank(e.target.value)}><option value="">全部题库（含历史记录）</option>{catalog.map(([id,name]) => <option key={id} value={id}>{name}</option>)}</select></label>
          <label>排序<select value={order} onChange={e=>setOrder(e.target.value)}><option value="answered">累计作答</option><option value="week">近7天作答</option><option value="recent">最近学习</option><option value="name">姓名</option></select></label>
        </div>
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:14}}><thead><tr>{["用户","作答次数","覆盖题数","正确率","近7天","完成 / 开始","未掌握错题","最近学习",""].map((x,i)=><th key={i} style={cell}>{x}</th>)}</tr></thead>
          <tbody>{rows.map(m=><tr key={m.username}><td style={cell}><b>{m.name}</b><br/><small>{m.username}</small></td><td style={cell}>{m.stats.answered}</td><td style={cell}>{m.stats.unique}</td><td style={cell}>{pct(m.stats.correct,m.stats.answered)}</td><td style={cell}>{m.stats.week}</td><td style={cell}>{m.stats.finished} / {m.stats.sessions}</td><td style={cell}>{m.stats.mistakes}</td><td style={cell}>{studyDate(m.stats.lastStudy)}</td><td style={cell}><button onClick={()=>setDetail(detail===m.username?"":m.username)} aria-expanded={detail===m.username}>{detail===m.username?"收起":"详情"}</button></td></tr>)}</tbody></table>
          {!rows.length && <p>暂无匹配用户。</p>}
        </div>
      </section>
      {selected && <section className="panel">
        <h2>{selected.name} · 各题库学习情况</h2>
        {!selected.banks.filter(b=>!bank || b.id===bank).length ? <p>该范围暂无学习记录。</p> : <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:14}}><thead><tr>{["题库","作答次数","覆盖题数","正确率","近7天","完成 / 开始","未掌握错题","最近学习"].map(x=><th key={x} style={cell}>{x}</th>)}</tr></thead>
            <tbody>{selected.banks.filter(b=>!bank || b.id===bank).map(b=><tr key={b.id}><td style={cell}>{b.name}</td><td style={cell}>{b.answered}</td><td style={cell}>{b.unique}</td><td style={cell}>{pct(b.correct,b.answered)}</td><td style={cell}>{b.week}</td><td style={cell}>{b.finished} / {b.sessions}</td><td style={cell}>{b.mistakes}</td><td style={cell}>{studyDate(b.lastStudy)}</td></tr>)}</tbody>
          </table>
        </div>}
      </section>}
    </>}
  </>;
}
