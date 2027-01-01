"use client";
import Link from "next/link";
import { useEffect } from "react";
import { COL, useMerge } from "./ui";
import { FLEX_LESSONS as L, MODULES } from "./lessonsData";

const KEY = "layoutlab-lessons";
const W = [90, 130, 70, 110, 80, 120], HH = [60, 100, 44, 80, 70, 52];
type S = { i: number; vals: string[]; done: boolean[]; mod: number };

export default function Lessons() {
  const [s, set] = useMerge<S>({ i: 0, vals: L.map((l) => l.def), done: L.map(() => false), mod: 0 });

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "null") as { done?: boolean[] } | null;
      const m = parseInt(new URLSearchParams(window.location.search).get("m") || "0", 10);
      const done = L.map((_, k) => !!saved?.done?.[k]);
      const first = done.findIndex((d) => !d);
      set({ done, i: first < 0 ? 0 : first, mod: m >= 0 && m < MODULES.length ? m : 0 });
    } catch { /* storage blocked */ }
  }, [set]);
  const save = (done: boolean[]) => { try { localStorage.setItem(KEY, JSON.stringify({ done })); } catch { /* storage blocked */ } };

  const l = L[s.i], v = s.vals[s.i], ok = v === l.goal;
  const base: Record<string, string> = { display: "flex", "flex-direction": "row", "justify-content": "flex-start", "align-items": "flex-start", "flex-wrap": "nowrap", gap: "12px" };
  if (s.i === 3) base["align-items"] = "stretch";
  base[l.prop] = v;
  const cstyle = Object.fromEntries(Object.entries(base).map(([k, x]) => [k.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase()), x])) as React.CSSProperties;
  const col = base["flex-direction"].startsWith("column");
  const items = Array.from({ length: l.n }, (_, k) => {
    const st: React.CSSProperties = { flex: "none", background: COL[k] };
    if (col) Object.assign(st, { height: Math.round(HH[k] * 0.45), width: W[k] + 20 });
    else if (l.prop === "flex-wrap") Object.assign(st, { width: W[k] + 60, height: 56, flexShrink: 1 });
    else Object.assign(st, { flex: `0 1 ${W[k]}px`, minWidth: 30, height: base["align-items"] === "stretch" ? "auto" : HH[k] });
    if (l.prop === "display" && v === "block") Object.assign(st, { marginBottom: 10, height: 44 });
    return st;
  });
  const pick = (o: string) => {
    const vals = s.vals.slice(); vals[s.i] = o;
    const done = s.done.slice(); if (o === l.goal) done[s.i] = true;
    set({ vals, done }); save(done);
  };
  const doneN = s.done.filter(Boolean).length;
  const ALL = MODULES[0].lessons, mod = MODULES[s.mod];
  const go = (i: number) => { if (i >= 0 && i < L.length) { set({ i }); window.scrollTo({ top: 0, behavior: "smooth" }); } };
  const show = l.prop === "display" ? [["display", v]] : [["display", "flex"], [l.prop, v]];

  return (
    <div className="wrap"><div className="lw">
      <aside className="side">
        <div className="mtabs">{MODULES.map((m, k) => <button key={m.name} className={k === s.mod ? "on" : ""} onClick={() => set({ mod: k })}>{k === 4 ? "Sizing" : m.name}</button>)}</div>
        <div className="prog"><span>{mod.name}</span><span>{s.mod === 0 ? doneN : 0} / {mod.lessons.length} done</span></div>
        <div className="bar"><i style={{ width: (s.mod === 0 ? Math.round(doneN / 12 * 100) : 0) + "%" }} /></div>
        <div className="llist">{mod.lessons.map((t, k) => {
          const live = s.mod === 0 && k < L.length;
          return <button key={t} className={"lrow " + (s.mod === 0 && k === s.i ? "on " : "") + (live ? "" : "lock")} onClick={() => live && go(k)} disabled={!live}>
            <span className="n">{String(k + 1).padStart(2, "0")}</span><span>{t}</span><span className={"ck " + (live && s.done[k] ? "d" : "")}>{live && s.done[k] ? "✓" : ""}</span></button>;
        })}</div>
      </aside>
      <div className="lmain">{s.mod === 0 ? <>
        <div className="crumb">Lessons / Flexbox / Lesson {s.i + 1} of 12</div>
        <h1><code>{l.prop === "display" ? "display: flex" : l.prop}</code></h1>
        <p className="explain">{l.explain}</p>
        <div className="demo"><div className="dstage">
          <div className="dcont" style={cstyle}>{items.map((st, k) => <div key={k} className="it" style={st}>{k + 1}</div>)}</div>
          <div className="prop"><span className="pn">{l.prop}</span><div className="opts">{l.opts.map((o) => <button key={o} className={o === v ? "on" : ""} onClick={() => pick(o)}>{o}</button>)}</div></div>
          <div className={"task " + (ok ? "ok" : "")}><b className="t">{ok ? "DONE" : "YOUR TURN"}</b><span>{ok ? "Nice, that’s it. This lesson is complete." : l.task}</span></div></div>
          <div className="dside"><div className="codebox"><div className="ch"><span className="dots"><i /><i /><i /></span><span>lesson.css</span></div>
            <div className="code"><div><span className="sel">.container</span> {"{"}</div>{show.map(([p, x]) => <div key={p} className="ln"><span className="p">{p}</span>: <span className="v">{x}</span>;</div>)}<div>{"}"}</div></div></div>
            <div className="good"><b>Good to know</b>{l.tip}</div></div></div>
        <div className="lnav">
          <button className="btn line" onClick={() => go(s.i - 1)} disabled={s.i === 0}>← {s.i > 0 ? ALL[s.i - 1] : "First lesson"}</button>
          {s.i < L.length - 1 ? <button className="btn coral" onClick={() => go(s.i + 1)}>Next: {ALL[s.i + 1]} →</button>
            : <Link className="btn coral" href="/challenges/">Test yourself in Challenges →</Link>}
        </div>
      </> : <>
        <div className="crumb">Lessons / {mod.name}</div><h1><code>{mod.name}</code></h1>
        <p className="explain">{mod.intro}</p>
        <div className="soonbox"><div className="sb1"><b>Coming next</b>These lessons get the same live demo, CSS panel, “Your turn” task and tip as Flexbox.</div>
          <div className="les">{mod.lessons.map((x, k) => <span key={x}><b>{String(k + 1).padStart(2, "0")}</b>{x}</span>)}</div>
          <button className="btn coral sm" onClick={() => set({ mod: 0 })}>Back to Flexbox</button></div>
      </>}</div>
    </div></div>
  );
}
