"use client";
import { useEffect } from "react";
import { COL, useMerge } from "./ui";

const JC = ["flex-start", "center", "flex-end", "space-between", "space-around", "space-evenly"];
const AI = ["stretch", "flex-start", "center", "flex-end"];
const LV: [string, string][] = [["Beginner", "#2BB673"], ["Intermediate", "#FFC83D"], ["Advanced", "#FF6B4A"]];
const CH = Array.from({ length: 30 }, (_, i) => {
  const lv = Math.floor(i / 10);
  const cd = lv < 2 ? "row" : i % 3 === 0 ? "row" : "column";
  let cj = JC[(i * 5 + 1) % 6];
  const ca = lv === 0 ? "flex-start" : AI[(i * 3 + 1) % 4];
  if (lv === 0 && cj === "flex-start") cj = "center";
  return { lv, cd, cj, ca, n: 3 + lv };
});
const PJ: Record<string, string> = { "flex-start": "pack the boxes at the start", center: "gather the boxes in the middle", "flex-end": "push the boxes to the end", "space-between": "push the outer boxes to the edges", "space-around": "give every box equal space around it", "space-evenly": "make every gap exactly the same" };
const PA: Record<string, string> = { stretch: "stretch them to fill the other way", "flex-start": "line them up at the start of the other axis", center: "center them across", "flex-end": "line them up at the end of the other axis" };
const W = [64, 96, 52, 80, 70], HH = [52, 88, 40, 70, 60], WC = [140, 90, 170, 110, 130], HC = [34, 46, 30, 40, 36];
const its = (d: string, a: string, n: number, live: boolean) => Array.from({ length: n }, (_, k) => ({
  ...(d === "row" ? { flex: "none", width: W[k], height: a === "stretch" ? "auto" : HH[k] } : { flex: "none", height: HC[k], width: a === "stretch" ? "auto" : WC[k] }),
  ...(live ? { background: COL[k] } : {}),
}) as React.CSSProperties);
const KEY = "layoutlab-shadows";
type S = { ci: number; done: boolean[]; hint: boolean; cd: string; cj: string; ca: string };
const fresh = (i: number) => { const c = CH[i]; return { ci: i, hint: false, cd: c.lv < 2 ? c.cd : "row", cj: "flex-start", ca: c.lv === 0 ? c.ca : "stretch" }; };

export default function Shadows() {
  const [s, set] = useMerge<S>({ ...fresh(0), done: CH.map(() => false) });
  useEffect(() => {
    try { const d = JSON.parse(localStorage.getItem(KEY) || "null") as boolean[] | null; if (d) { const first = d.findIndex((x) => !x); set({ done: CH.map((_, i) => !!d[i]), ...fresh(first < 0 ? 0 : first) }); } } catch { /* storage blocked */ }
  }, [set]);
  const c = CH[s.ci], ok = s.cd === c.cd && s.cj === c.cj && s.ca === c.ca;
  const set1 = (p: Partial<S>) => {
    const n = { ...s, ...p }, done = s.done.slice();
    if (n.cd === c.cd && n.cj === c.cj && n.ca === c.ca) { done[s.ci] = true; try { localStorage.setItem(KEY, JSON.stringify(done)); } catch { /* storage blocked */ } }
    set({ ...p, done });
  };
  const lvDone = (l: number) => s.done.slice(l * 10, l * 10 + 10).filter(Boolean).length;
  let brief = (c.cd === "column" ? "Stack the boxes in a column, then " : "") + PJ[c.cj] + (c.lv > 0 ? ", and " + PA[c.ca] : "") + ".";
  brief = brief[0].toUpperCase() + brief.slice(1);
  const need = ["justify-content: " + c.cj]; if (c.lv > 0) need.push("align-items: " + c.ca); if (c.lv > 1) need.unshift("flex-direction: " + c.cd);
  const chips = (list: string[], cur: string, key: "cd" | "cj" | "ca") => <div className="opts">{list.map((v) => <button key={v} className={v === cur ? "on" : ""} onClick={() => set1({ [key]: v })}>{v}</button>)}</div>;

  return (
    <div className="wrap">
      <div className="lvls">{LV.map(([label, col], l) => <button key={label} className={c.lv === l ? "on" : ""} onClick={() => set(fresh(l * 10 + Math.min(9, lvDone(l))))}><i style={{ background: col }} />{label}<span>{lvDone(l)}/10</span></button>)}</div>
      <div className="chw"><div className={"cc " + (ok ? "solved" : "")}><div className="cchead"><span className="cnum">Shadow {String(s.ci + 1).padStart(2, "0")}</span><span className="clvl" style={{ background: LV[c.lv][1] }}>{LV[c.lv][0]}</span></div>
        <p className="brief">{brief}</p>
        <div className="cst">
          <div className="lay" style={{ display: "flex", flexDirection: c.cd as "row", justifyContent: c.cj, alignItems: c.ca }}>{its(c.cd, c.ca, c.n, false).map((st, i) => <div key={i} className="gh" style={st} />)}</div>
          <div className="lay" style={{ display: "flex", flexDirection: s.cd as "row", justifyContent: s.cj, alignItems: s.ca }}>{its(s.cd, s.ca, c.n, true).map((st, i) => <div key={i} className="lv" style={st}>{i + 1}</div>)}</div></div>
        <div className="cctl">
          {c.lv > 1 && <div className="prop"><span className="pn">flex-direction</span>{chips(["row", "column"], s.cd, "cd")}</div>}
          <div className="prop"><span className="pn">justify-content</span>{chips(JC, s.cj, "cj")}</div>
          {c.lv > 0 && <div className="prop"><span className="pn">align-items</span>{chips(AI, s.ca, "ca")}</div>}</div>
        {ok ? <div className="won"><span>Solved. Nice one.</span><button onClick={() => set(fresh((s.ci + 1) % 30))}>Next shadow →</button></div>
          : <div className="hint"><button className="hbtn" onClick={() => set({ hint: !s.hint })}>{s.hint ? "Hide hint" : "Show hint"}</button><span>{s.hint ? "You need " + need.join(" and ") + "." : "Stuck? The hint shows which values to use."}</span></div>}
      </div>
        <aside className="tiles"><h4>{LV[c.lv][0]} · {lvDone(c.lv)} / 10</h4><div className="tg">{CH.map((x, i) => ({ x, i })).filter(({ x }) => x.lv === c.lv).map(({ i }) => (
          <button key={i} className={"tile " + (i === s.ci ? "cur " : "") + (s.done[i] ? "ok" : "")} onClick={() => set(fresh(i))}>{String(i + 1).padStart(2, "0")}<i>{s.done[i] ? "✓" : ""}</i></button>))}</div>
          <div className="tnote">Saved in your browser.</div></aside></div>
    </div>
  );
}
