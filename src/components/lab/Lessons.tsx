"use client";
import Link from "next/link";
import { useEffect } from "react";
import { useMerge } from "./ui";
import { MODULES, TOTAL_LESSONS } from "./lessonsData";

const KEY = "layoutlab-lessons-v2";
const id = (m: number, i: number) => `${m}-${i}`;
type S = { mod: number; i: number; vals: Record<string, string>; done: Record<string, boolean> };

export default function Lessons() {
  const [s, set] = useMerge<S>({ mod: 0, i: 0, vals: {}, done: {} });

  useEffect(() => {
    let done: Record<string, boolean> = {};
    try {
      done = JSON.parse(localStorage.getItem(KEY) || "{}") as Record<string, boolean>;
      // carry over progress from the first version (Flexbox only)
      const old = JSON.parse(localStorage.getItem("layoutlab-lessons") || "null") as { done?: boolean[] } | null;
      old?.done?.forEach((d, k) => { if (d) done[id(0, k)] = true; });
    } catch { /* storage blocked */ }
    const q = new URLSearchParams(window.location.search), m = parseInt(q.get("m") || "", 10);
    const mod = m >= 0 && m < MODULES.length ? m : 0;
    const first = MODULES[mod].lessons.findIndex((_, k) => !done[id(mod, k)]);
    set({ done, mod, i: first < 0 ? 0 : first });
  }, [set]);

  const M = MODULES[s.mod], L = M.lessons[s.i], key = id(s.mod, s.i);
  const v = s.vals[key] ?? L.def, ok = v === L.goal;
  const pick = (o: string) => {
    const done = { ...s.done }; if (o === L.goal) done[key] = true;
    set({ vals: { ...s.vals, [key]: o }, done });
    try { localStorage.setItem(KEY, JSON.stringify(done)); } catch { /* storage blocked */ }
  };
  const go = (mod: number, i: number) => { set({ mod, i }); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const modDone = (m: number) => MODULES[m].lessons.filter((_, k) => s.done[id(m, k)]).length;
  const allDone = Object.values(s.done).filter(Boolean).length;
  const prev = s.i > 0 ? [s.mod, s.i - 1] : s.mod > 0 ? [s.mod - 1, MODULES[s.mod - 1].lessons.length - 1] : null;
  const next = s.i < M.lessons.length - 1 ? [s.mod, s.i + 1] : s.mod < MODULES.length - 1 ? [s.mod + 1, 0] : null;
  const lbl = (o: string) => L.labels?.[o] ?? o;

  return (
    <div className="wrap"><div className="lw">
      <aside className="side">
        <div className="mtabs">{MODULES.map((m, k) => <button key={m.name} className={k === s.mod ? "on" : ""} onClick={() => { const f = m.lessons.findIndex((_, j) => !s.done[id(k, j)]); go(k, f < 0 ? 0 : f); }}>{m.short}</button>)}</div>
        <div className="prog"><span>{M.name}</span><span>{modDone(s.mod)} / {M.lessons.length} done</span></div>
        <div className="bar"><i style={{ width: Math.round(modDone(s.mod) / M.lessons.length * 100) + "%" }} /></div>
        <div className="llist">{M.lessons.map((l, k) => (
          <button key={l.title + k} className={"lrow " + (k === s.i ? "on" : "")} onClick={() => go(s.mod, k)}>
            <span className="n">{String(k + 1).padStart(2, "0")}</span><span>{l.title}</span><span className={"ck " + (s.done[id(s.mod, k)] ? "d" : "")}>{s.done[id(s.mod, k)] ? "✓" : ""}</span></button>))}</div>
        <div className="prog" style={{ marginTop: 14, marginBottom: 0 }}><span>All modules</span><span>{allDone} / {TOTAL_LESSONS}</span></div>
      </aside>
      <div className="lmain">
        <div className="crumb">Lessons / {M.name} / Lesson {s.i + 1} of {M.lessons.length}</div>
        <h1><code>{L.title}</code></h1>
        <p className="explain">{L.explain}</p>
        <div className="demo"><div className="dstage">
          {L.demo(v)}
          <div className="prop"><span className="pn">{L.prop}</span><div className="opts">{L.opts.map((o) => <button key={o} className={o === v ? "on" : ""} onClick={() => pick(o)}>{lbl(o)}</button>)}</div></div>
          <div className={"task " + (ok ? "ok" : "")}><b className="t">{ok ? "DONE" : "YOUR TURN"}</b><span>{ok ? "Nice, that’s it. This lesson is complete." : L.task}</span></div></div>
          <div className="dside"><div className="codebox"><div className="ch"><span className="dots"><i /><i /><i /></span><span>lesson.css</span></div>
            <div className="code">{L.code(v).map((b, bi) => <div key={bi} style={{ marginBottom: 6 }}><div><span className="sel">{b.sel}</span> {"{"}</div>
              {b.lines.map(([p, x]) => <div key={p} className="ln"><span className="p">{p}</span>{x.startsWith("{") ? " " : ": "}<span className="v">{x}</span>{x.startsWith("{") ? "" : ";"}</div>)}<div>{"}"}</div></div>)}</div></div>
            <div className="good"><b>Good to know</b>{L.tip}</div></div></div>
        <div className="lnav">
          {prev ? <button className="btn line" onClick={() => go(prev[0], prev[1])}>← {MODULES[prev[0]].lessons[prev[1]].title}</button> : <span />}
          {next ? <button className="btn coral" onClick={() => go(next[0], next[1])}>Next: {next[0] !== s.mod ? MODULES[next[0]].name + " · " : ""}{MODULES[next[0]].lessons[next[1]].title} →</button>
            : <Link className="btn coral" href="/challenges/">Test yourself in Challenges →</Link>}
        </div>
      </div>
    </div></div>
  );
}
