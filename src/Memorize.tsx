import { useState } from "react";
import { api, types, type Home, type Question } from "./api";

export default function Memorize({ home, initialBank }: { home: Home; initialBank?: string }) {
  const [bank, setBank] = useState(initialBank || home.banks[0]?.id || "");
  const [unit, setUnit] = useState("");
  const [items, setItems] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const selectedBank = home.banks.find((b) => b.id === bank);
  const selectedUnit = unit || selectedBank?.units[0]?.id || "";
  const question = items[index];
  async function start() {
    setLoading(true); setError("");
    try {
      const result = await api<Question[]>("memorize", { bank, unit: selectedUnit });
      setItems(result); setIndex(0); setRevealed(false);
      if (!result.length) setError("当前单元暂无题目。");
    } catch (e) { setError((e as Error).message); }
    finally { setLoading(false); }
  }
  function move(next: number) { setIndex(next); setRevealed(false); }
  return <>
    <h1>背题</h1>
    <section className="panel">
      <div className="fields">
        <label>题库<select value={bank} onChange={(e) => { setBank(e.target.value); setUnit(""); setItems([]); setError(""); }}>
          {home.banks.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
        </select></label>
        <label>学习单元<select value={selectedUnit} onChange={(e) => { setUnit(e.target.value); setItems([]); setError(""); }}>
          {selectedBank?.units.map((u) => <option key={u.id} value={u.id}>{u.name} · {u.count} 题</option>)}
        </select></label>
      </div>
      <p>先回忆答案，再显示答案和解析。背题不会影响练习记录。</p>
      <button className="primary" disabled={loading || !selectedUnit} onClick={start}>{loading ? "加载中…" : "开始背题"}</button>
      {error && <p role="alert">{error}</p>}
    </section>
    {question && <section className="panel practice">
      <progress max={items.length} value={index + 1} />
      <p>{types[question.type]} · {index + 1} / {items.length}</p>
      <h2>{question.stem}</h2>
      <div className="options">{question.options.map((option, i) => <div key={i}><b>{String.fromCharCode(65 + i)}.</b> {option}</div>)}</div>
      {revealed && <div className="feedback"><b>正确答案：{question.answer?.join("、")}</b>{question.explanation && <p>{question.explanation}</p>}</div>}
      <div className="actions">
        <button onClick={() => setRevealed(!revealed)}>{revealed ? "隐藏答案" : "显示答案"}</button>
        <button disabled={index === 0} onClick={() => move(index - 1)}>上一题</button>
        <button disabled={index === items.length - 1} onClick={() => move(index + 1)}>下一题</button>
      </div>
    </section>}
  </>;
}
