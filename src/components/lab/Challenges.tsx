"use client";
import { useEffect } from "react";
import { getChallengesByLevel, type Category, type Challenge, type Difficulty } from "@/data/challenges";
import { downloadCertificate } from "@/utils/certificate";
import { COL, copyText, useFlash, useMerge } from "./ui";
import Shadows from "./Shadows";

const KEY = "css-master-v2";
const LV: [Category, Difficulty][] = [["flexbox", "beginner"], ["flexbox", "intermediate"], ["flexbox", "advanced"], ["grid", "beginner"], ["grid", "intermediate"], ["grid", "advanced"]];
const LC: Record<Difficulty, string> = { beginner: "#2BB673", intermediate: "#FFC83D", advanced: "#FF6B4A" };
const CAP = (x: string) => x[0].toUpperCase() + x.slice(1);
const NAME = (i: number) => (LV[i][0] === "flexbox" ? "Flexbox" : "CSS Grid") + " · " + CAP(LV[i][1]);
const QS = (i: number) => getChallengesByLevel(LV[i][0], LV[i][1]);
const TOTAL = LV.reduce((n, _, i) => n + QS(i).length, 0);

/** Tailwind classes used by the challenge previews, as inline styles. */
const TW: Record<string, React.CSSProperties> = {
  "w-8": { width: 32 }, "w-10": { width: 40 }, "w-12": { width: 48 }, "w-16": { width: 64 }, "w-20": { width: 80 }, "h-8": { height: 32 }, "h-10": { height: 40 }, "h-12": { height: 48 },
  "flex-1": { flex: "1 1 0%" }, "flex-[2]": { flex: "2 1 0%" }, "self-center": { alignSelf: "center" }, "order-[-1]": { order: -1 }, "py-6": { paddingTop: 24, paddingBottom: 24 },
  "shrink-0": { flexShrink: 0 }, "min-w-0": { minWidth: 0 }, truncate: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  "col-span-2": { gridColumn: "span 2" }, "row-span-2": { gridRow: "span 2" },
  "[grid-area:footer]": { gridArea: "footer" }, "[grid-area:header]": { gridArea: "header" }, "[grid-area:main]": { gridArea: "main" }, "[grid-area:sidebar]": { gridArea: "sidebar" },
  "[grid-column:1/-1]": { gridColumn: "1/-1" }, "[grid-column:2/4]": { gridColumn: "2/4" },
};
const itemStyle = (cls: string | undefined, i: number): React.CSSProperties =>
  Object.assign({ background: COL[i % 7] }, ...(cls || "").split(/\s+/).filter(Boolean).map((c) => TW[c] || {}));

type Rec = { bestCorrect: number; totalChallenges: number; attempts: number; lastAnswers: Record<string, boolean> };
type Store = { levels: Record<string, Rec>; globalStreak: number };
const load = (): Store => { try { return JSON.parse(localStorage.getItem(KEY) || "null") || { levels: {}, globalStreak: 0 }; } catch { return { levels: {}, globalStreak: 0 }; } };
const keyOf = (i: number) => LV[i][0] + "-" + LV[i][1];

type S = { mode: "quiz" | "shadow"; screen: "levels" | "quiz" | "done"; lv: number; qi: number; picked: number | null; correct: number; answers: Record<string, boolean>; best: Record<number, number>; name: string };

export default function Challenges() {
  const [s, set] = useMerge<S>({ mode: "quiz", screen: "levels", lv: 0, qi: 0, picked: null, correct: 0, answers: {}, best: {}, name: "" });
  const [flash, doFlash] = useFlash();

  useEffect(() => {
    const st = load(), best: Record<number, number> = {};
    LV.forEach((_, i) => { const r = st.levels[keyOf(i)]; if (r) best[i] = r.bestCorrect; });
    let name = ""; try { name = localStorage.getItem("layoutlab-name") || ""; } catch { /* storage blocked */ }
    set({ best, name });
  }, [set]);

  const start = (i: number) => { set({ screen: "quiz", lv: i, qi: 0, picked: null, correct: 0, answers: {} }); window.scrollTo({ top: 0 }); };
  const qs = QS(s.lv), q: Challenge = qs[Math.min(s.qi, qs.length - 1)];
  const answered = s.picked !== null, right = answered && s.picked === q.correctIndex, last = s.qi === qs.length - 1;
  const doneLv = LV.filter((_, i) => s.best[i] !== undefined).length, unlocked = doneLv === LV.length;
  const totalRight = LV.reduce((n, _, i) => n + (s.best[i] || 0), 0);
  const nextIdx = LV.findIndex((_, i) => i > s.lv && s.best[i] === undefined);

  const finish = () => {
    const st = load(), k = keyOf(s.lv), old = st.levels[k];
    st.levels[k] = { bestCorrect: Math.max(old?.bestCorrect || 0, s.correct), totalChallenges: qs.length, attempts: (old?.attempts || 0) + 1, lastAnswers: s.answers };
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* storage blocked */ }
    set({ screen: "done", best: { ...s.best, [s.lv]: st.levels[k].bestCorrect } });
  };
  const today = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  return (<>
    <div className="wrap"><div className="chh"><div><div className="crumb">Challenges</div><h1 className="ph1">Prove you’ve got it.</h1>
      <p className="explain" style={{ margin: 0 }}>Six quiz levels, then a certificate with your name on it.</p></div>
      <div className="chprog"><b>{totalRight}</b><span>/ {TOTAL} answered right</span><div className="bar"><i style={{ width: Math.round(totalRight / TOTAL * 100) + "%" }} /></div></div></div>
      <div className="ctabs2"><button className={s.mode === "quiz" ? "on" : ""} onClick={() => set({ mode: "quiz" })}>Quiz levels</button><button className={s.mode === "shadow" ? "on" : ""} onClick={() => set({ mode: "shadow" })}>Practice: match the shadows</button></div></div>

    {s.mode === "shadow" ? <Shadows /> : <div className="wrap">
      {s.screen === "levels" && <div className="lvwrap">
        <div className="lvgrid">{LV.map(([cat, diff], i) => { const n = QS(i).length, b = s.best[i], played = b !== undefined; return (
          <div key={i} className={"lvc " + (played ? "played" : "")} style={{ ["--lc" as string]: LC[diff] } as React.CSSProperties}>
            <div className="lvt"><span className={"lvi " + cat}><i /><i /><i /><i /></span><span className="lvd">{CAP(diff)}</span>{played && <span className="lvok">✓</span>}</div>
            <h3>{NAME(i)}</h3><p className="mono">{n} questions</p>
            <div className="lvbar"><i style={{ width: (played ? Math.round(b / n * 100) : 0) + "%" }} /></div>
            <div className="lvb"><span className="mono">{played ? `Best ${b} / ${n}` : "Not played yet"}</span><button className={"btn sm " + (played ? "line" : "ink")} onClick={() => start(i)}>{played ? "Play again" : "Start"}</button></div></div>); })}</div>
        <aside className="certw"><div className="certh"><h3>Your certificate</h3><span className="mono">{doneLv} / 6 levels</span></div>
          <div className={"cert " + (unlocked ? "open" : "lockd")}><div className="cstripe"><i /><i /><i /><i /></div>
            <div className="cin"><span className="mk"><i /><i /><i /><i /></span><p className="ck mono">Certificate of completion</p><h4>Layout Lab</h4><p className="cs">This certifies that</p>
              <p className="cname">{s.name.trim() || "Your name"}</p><p className="cs">completed all six Flexbox and CSS Grid challenge levels</p>
              <div className="cfoot"><div><b>Aâdila Bendahou</b><span>Creator, Layout Lab</span></div><div className="seal"><b>{totalRight}/{TOTAL}</b><span>score</span></div><div><b>{today}</b><span>layoutlab.adilaben.com</span></div></div></div>
            {!unlocked && <div className="clock"><span>🔒</span><b>{6 - doneLv} level{6 - doneLv === 1 ? "" : "s"} to go</b></div>}</div>
          {unlocked ? <div className="cform"><input value={s.name} maxLength={40} placeholder="Your name on the certificate" aria-label="Your name"
            onChange={(e) => { set({ name: e.target.value }); try { localStorage.setItem("layoutlab-name", e.target.value); } catch { /* storage blocked */ } }} />
            <button className="btn coral sm" onClick={() => void downloadCertificate({ name: s.name, score: { correct: totalRight, total: TOTAL } })}>Download PNG</button></div>
            : <p className="cnote2">Finish all six levels to unlock it. Your progress is saved in this browser, no account needed.</p>}
        </aside></div>}

      {s.screen === "quiz" && <div className="quiz"><div className="qtop"><button className="qback" onClick={() => set({ screen: "levels" })}>← All levels</button>
        <span className="qlv" style={{ ["--lc" as string]: LC[LV[s.lv][1]] } as React.CSSProperties}>{NAME(s.lv)}</span>
        <div className="qdots">{qs.map((_, i) => <i key={i} className={i < s.qi ? "past" : i === s.qi ? "now" : ""} />)}</div><span className="mono qn">{s.qi + 1} / {qs.length}</span></div>
        <div className="qgrid"><div className="qleft"><span className="qprop mono">{q.property}</span><h2>{q.title}</h2><p className="qq">{q.question}</p>
          <div className="qopts">{q.options.map((label, i) => (
            <button key={i} className={"qo " + (!answered ? "" : i === q.correctIndex ? "right" : i === s.picked ? "wrong" : "dim")} disabled={answered}
              onClick={() => set({ picked: i, correct: s.correct + (i === q.correctIndex ? 1 : 0), answers: { ...s.answers, [q.id]: i === q.correctIndex } })}>
              <span className="ql">{"ABCD"[i]}</span><code>{label}</code><span className="qm">{answered ? (i === q.correctIndex ? "✓" : i === s.picked ? "✕" : "") : ""}</span></button>))}</div>
          {answered && <div className={"qexp " + (right ? "ok" : "no")}><b>{right ? "Correct." : "Not quite."}</b><p>{q.explanation}</p>
            <button className="btn ink sm" onClick={() => (last ? finish() : set({ qi: s.qi + 1, picked: null }))}>{last ? "See results" : "Next question"} →</button></div>}</div>
          <div className="qprev"><div className="qph mono">Live preview</div><div className="qpwrap"><div className="qpbox" style={q.preview.containerStyle}>
            {q.preview.items.map((it, i) => <div key={i} className="qpi" style={itemStyle(it.className, i)}>{it.label}</div>)}</div></div></div></div></div>}

      {s.screen === "done" && <div className="qdone"><span className="qlv" style={{ ["--lc" as string]: LC[LV[s.lv][1]] } as React.CSSProperties}>{NAME(s.lv)}</span>
        <div className="bigscore"><b>{s.correct}</b><span>/ {qs.length}</span></div>
        <h2>{s.correct === qs.length ? "Perfect score." : s.correct >= qs.length / 2 ? "Nicely done." : "Good start."}</h2>
        <p>{unlocked ? "All six levels done. Your certificate is ready on the levels page." : `${6 - doneLv} more level${6 - doneLv === 1 ? "" : "s"} until your certificate.`}</p>
        <div className="ctas" style={{ justifyContent: "center" }}>
          <button className="btn coral" onClick={() => (nextIdx >= 0 ? start(nextIdx) : set({ screen: "levels" }))}>{nextIdx >= 0 ? "Next: " + NAME(nextIdx) : "Get your certificate"}</button>
          <button className="btn line" onClick={() => start(s.lv)}>Try again</button>
          <button className="btn line" onClick={() => { copyText(`I scored ${s.correct}/${qs.length} on Layout Lab · ${NAME(s.lv)} → https://layoutlab.adilaben.com`); doFlash("share"); }}>{flash === "share" ? "Copied ✓" : "Share score"}</button></div>
        <button className="qback" style={{ marginTop: 22 }} onClick={() => set({ screen: "levels" })}>← All levels</button></div>}
    </div>}
  </>);
}
