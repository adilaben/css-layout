"use client";
import Link from "next/link";
import { useEffect } from "react";
import { COL, Opts, Stepper, cl, copyText, openCodePen, useFlash, useMerge } from "./ui";
import { MODULES } from "./lessonsData";

const W = [72, 108, 56, 90, 64, 96], H = [56, 100, 40, 76, 88, 48], WC = [150, 96, 190, 120, 170, 110], HC = [30, 40, 26, 36, 28, 34], GH = [48, 76, 40, 62, 54, 68];
const CW = [64, 96, 52], CH = [52, 88, 40], CWC = [140, 90, 170], CHC = [40, 56, 34];
const JC = ["flex-start", "center", "space-between", "space-around", "space-evenly"] as const;
const AI = ["stretch", "flex-start", "center", "flex-end"] as const;
const TARGETS = [{ cd: "row", cj: "space-between", ca: "center" }, { cd: "row", cj: "center", ca: "flex-end" }, { cd: "column", cj: "space-evenly", ca: "center" }];
const BG = ["#FFE3DA", "#FFF0C2", "#D5F2E2", "#E7E1FF", "#DCEEFF"];
const ART: [number, number, number, number, string][][] = [
  [[0, 30, 22, 40, "#FF6B4A"], [27, 18, 34, 52, "#FFC83D"], [66, 34, 20, 36, "#2BB673"]],
  [[0, 0, 56, 38, "#A897FF"], [62, 0, 38, 38, "#FFC83D"], [0, 44, 38, 38, "#5AAEFF"], [44, 44, 56, 38, "#FF6B4A"]],
  [[0, 14, 70, 60, "#fff"], [46, 0, 30, 30, "#FF6B4A"]],
  [[0, 10, 30, 66, "#A897FF"], [36, 10, 64, 30, "#fff"], [36, 46, 64, 30, "#fff"]],
  [[0, 12, 44, 62, "#1B1B1F"], [50, 24, 50, 38, "#5AAEFF"]],
];
const TIP: Record<string, string> = {
  "flex-start": "justify-content: flex-start packs the boxes at the start of the row.",
  center: "justify-content: center groups the boxes in the middle.",
  "space-between": "space-between pushes the first and last box to the edges and shares the space in between.",
  "space-around": "space-around gives every box equal space on both sides.",
  "space-evenly": "space-evenly makes every gap exactly the same, edges included.",
};
type S = { disp: "flex" | "grid"; dir: "row" | "column"; jc: string; ai: string; gap: number; cols: number; n: number; ci: number; cd: string; cj: string; ca: string; done: boolean[]; open: number };

export default function Home() {
  const [s, set] = useMerge<S>({ disp: "flex", dir: "row", jc: "space-between", ai: "center", gap: 16, cols: 3, n: 4, ci: 0, cd: "row", cj: "flex-start", ca: "stretch", done: [false, false, false], open: 0 });
  const [flash, doFlash] = useFlash();

  useEffect(() => {
    const kd = (e: KeyboardEvent) => {
      const tg = (e.target as HTMLElement | null)?.tagName || "";
      if (/INPUT|TEXTAREA|SELECT/.test(tg) || e.altKey || e.ctrlKey || e.metaKey) return;
      const sp = e.key === " " && tg !== "BUTTON" && tg !== "A";
      const down = e.key === "ArrowDown" || e.key === "PageDown" || (sp && !e.shiftKey), up = e.key === "ArrowUp" || e.key === "PageUp" || (sp && e.shiftKey);
      if (!down && !up) return;
      const y = window.scrollY, tops = Array.from(document.querySelectorAll("[data-snap]")).map((el) => Math.round(el.getBoundingClientRect().top + y)).sort((a, b) => a - b);
      const t = down ? tops.find((x) => x > y + 8) : tops.slice().reverse().find((x) => x < y - 8);
      if (t === undefined) return;
      e.preventDefault(); window.scrollTo({ top: t, behavior: "smooth" });
    };
    window.addEventListener("keydown", kd);
    return () => window.removeEventListener("keydown", kd);
  }, []);

  const cstyle = (mini: boolean): React.CSSProperties => {
    const g = mini ? Math.max(4, s.gap / 3) : s.gap;
    return s.disp === "flex"
      ? { display: "flex", flexDirection: s.dir, justifyContent: s.jc, alignItems: s.ai, gap: g }
      : { display: "grid", gridTemplateColumns: `repeat(${s.cols},1fr)`, alignItems: s.ai, gap: g };
  };
  const item = (i: number, mini: boolean): React.CSSProperties => {
    const k = mini ? 1 : 0, st: React.CSSProperties = { background: COL[i] };
    if (s.disp === "grid") return { ...st, height: s.ai === "stretch" ? "auto" : (mini ? GH[i] / 2 : GH[i]), minHeight: mini ? undefined : 40 };
    if (s.dir === "row") return { ...st, flex: `0 1 ${mini ? W[i] / 2 : W[i]}px`, minWidth: mini ? 8 : 30, height: s.ai === "stretch" ? "auto" : (k ? H[i] / 2.2 : H[i]) };
    return { ...st, flex: "none", height: mini ? HC[i] / 3 : HC[i], width: s.ai === "stretch" ? "auto" : (mini ? WC[i] / 2.5 : WC[i]) };
  };
  const code: [string, string][] = s.disp === "flex"
    ? [["display", "flex"], ["flex-direction", s.dir], ["justify-content", s.jc], ["align-items", s.ai], ["gap", s.gap + "px"]]
    : [["display", "grid"], ["grid-template-columns", `repeat(${s.cols}, 1fr)`], ["align-items", s.ai], ["gap", s.gap + "px"]];
  const t = TARGETS[s.ci], solved = s.cd === t.cd && s.cj === t.cj && s.ca === t.ca;
  const cset = (p: Partial<S>) => { const n = { ...s, ...p }, tt = TARGETS[n.ci]; const done = s.done.slice(); if (n.cd === tt.cd && n.cj === tt.cj && n.ca === tt.ca) done[n.ci] = true; set({ ...p, done }); };
  const pickC = (i: number) => set({ ci: i, cd: "row", cj: "flex-start", ca: "stretch" });
  const citems = (d: string, a: string, live: boolean) => [0, 1, 2].map((i) => ({
    ...(d === "row" ? { flex: "none", width: CW[i], height: a === "stretch" ? "auto" : CH[i] } : { flex: "none", height: CHC[i], width: a === "stretch" ? "auto" : CWC[i] }),
    ...(live ? { background: COL[i] } : {}),
  }) as React.CSSProperties);
  const wrong = [s.cd !== t.cd && "direction", s.cj !== t.cj && "main axis", s.ca !== t.ca && "cross axis"].filter(Boolean).join(", ");
  const codeText = ".box {\n" + code.map(([p, v]) => `  ${p}: ${v};`).join("\n") + "\n}";
  const htmlText = '<div class="box">\n' + Array.from({ length: s.n }, (_, i) => `  <div class="item">${i + 1}</div>`).join("\n") + "\n</div>";
  const studioLink = "https://layoutlab.adilaben.com/studio/#" + btoa(JSON.stringify({ m: "flex", dir: s.dir, jc: s.jc, ai: s.ai, gap: s.gap, n: s.n }));
  const mod = MODULES[s.open];

  return (
    <>
      <div className="wrap">
        <header className="hero"><span className="chip"><i />Free · no login · 30 challenges</span>
          <h1>Make CSS layout <span className="blk">finally</span> <span className="blk2">click.</span></h1>
          <p className="lede">Click a value. Watch the boxes move. Keep the CSS.</p>
          <div className="ctas"><Link className="btn coral" href="/lessons/">Start lesson 1</Link><Link className="btn line" href="/studio/">Open the studio</Link></div></header>
        <div className="pgw"><div className="pg">
          <div className="stagebox"><div className="sbar"><span className="t">Try it right here</span>
            <div className="stps"><span className="pn">gap</span><Stepper label="gap" value={s.gap} unit="px" onDown={() => set({ gap: cl(s.gap - 8, 0, 48) })} onUp={() => set({ gap: cl(s.gap + 8, 0, 48) })} />
              <span className="pn">items</span><Stepper label="items" value={s.n} onDown={() => set({ n: cl(s.n - 1, 2, 6) })} onUp={() => set({ n: cl(s.n + 1, 2, 6) })} /></div>
            <div className="sw2"><button className={s.disp === "flex" ? "on" : ""} onClick={() => set({ disp: "flex" })}>flex</button><button className={s.disp === "grid" ? "on" : ""} onClick={() => set({ disp: "grid", ai: s.ai === "center" ? "stretch" : s.ai })}>grid</button></div></div>
            <div className="cont"><div className="box" style={cstyle(false)}>{Array.from({ length: s.n }, (_, i) => <div key={i} className="it" style={item(i, false)}>{i + 1}</div>)}</div></div>
            <div className="ctl">
              {s.disp === "flex" ? <>
                <div className="prop"><span className="pn">flex-direction</span><Opts list={["row", "column"] as const} cur={s.dir} onPick={(v) => set({ dir: v })} /></div>
                <div className="prop"><span className="pn">justify-content</span><Opts list={JC} cur={s.jc as typeof JC[number]} onPick={(v) => set({ jc: v })} /></div>
              </> : <div className="prop"><span className="pn">columns</span><Opts list={[2, 3, 4] as const} cur={s.cols as 2 | 3 | 4} onPick={(v) => set({ cols: v })} label={(v) => `repeat(${v}, 1fr)`} /></div>}
              <div className="prop"><span className="pn">align-items</span><Opts list={AI} cur={s.ai as typeof AI[number]} onPick={(v) => set({ ai: v })} /></div>
            </div></div>
          <div className="codebox"><div className="ch"><span className="dots"><i /><i /><i /></span><span>style.css</span></div>
            <div className="code"><div className="c">{"/* updates as you click */"}</div><div><span className="sel">.box</span> {"{"}</div>
              {code.map(([p, v]) => <div key={p} className="ln"><span className="p">{p}</span>: <span className="v">{v}</span>;</div>)}<div>{"}"}</div></div>
            <div className="tipc"><b>What just happened?</b> {s.disp === "grid" ? `grid-template-columns made ${s.cols} equal columns. Items fill them left to right, then wrap to a new row.` : TIP[s.jc]}</div></div>
        </div></div></div>

      <section className="sec" data-snap style={{ paddingTop: 0 }}><div className="wrap"><div className="chalw"><div className="chal"><div>
        <span className="eyebrow" style={{ background: "#fff", color: "#2B7A50" }}>Challenges</span><h2>Match the shadows.</h2>
        <p className="para">Move your boxes onto the grey shadows.</p>
        <div className="cnums">{[0, 1, 2].map((i) => <button key={i} className={(s.ci === i ? "on " : "") + (s.done[i] ? "ok" : "")} onClick={() => pickC(i)}>0{i + 1}</button>)}</div>
        <Link className="btn line sm" style={{ marginTop: 20 }} href="/challenges/">Quiz levels &amp; certificate →</Link></div>
        <div className={"cc " + (solved ? "solved" : "")}><div className="cst">
          <div className="lay" style={{ display: "flex", flexDirection: t.cd as "row", justifyContent: t.cj, alignItems: t.ca }}>{citems(t.cd, t.ca, false).map((st, i) => <div key={i} className="gh" style={st} />)}</div>
          <div className="lay" style={{ display: "flex", flexDirection: s.cd as "row", justifyContent: s.cj, alignItems: s.ca }}>{citems(s.cd, s.ca, true).map((st, i) => <div key={i} className="lv" style={st}>{i + 1}</div>)}</div></div>
          <div className="cctl">
            <div className="prop"><span className="pn">flex-direction</span><Opts list={["row", "column"] as const} cur={s.cd as "row"} onPick={(v) => cset({ cd: v })} /></div>
            <div className="prop"><span className="pn">justify-content</span><Opts list={JC} cur={s.cj as typeof JC[number]} onPick={(v) => cset({ cj: v })} /></div>
            <div className="prop"><span className="pn">align-items</span><Opts list={AI} cur={s.ca as typeof AI[number]} onPick={(v) => cset({ ca: v })} /></div></div>
          {solved ? <div className="won"><span>Solved. Nice one.</span><button onClick={() => pickC((s.ci + 1) % 3)}>Next challenge →</button></div> : <div className="hint">Not yet. Check the {wrong}.</div>}
        </div></div></div></div></section>

      <section className="sec" data-snap style={{ paddingTop: 0 }}><div className="wrap"><span className="eyebrow" style={{ background: "#FFE3DA", color: "#C2401F" }}>Lessons</span><h2>Five modules. One at a time.</h2>
        <p className="para">Pick a module to see what’s inside.</p>
        <div className="cards">{MODULES.map((m, i) => (
          <button key={m.name} className={"card " + (s.open === i ? "open" : "")} style={{ background: BG[i] }} onClick={() => set({ open: i })}>
            {m.isNew && <span className="new">NEW</span>}
            <span className="art">{ART[i].map(([x, y, w, h, c], k) => <i key={k} style={{ left: x + "%", top: y, width: w + "%", height: h, background: c }} />)}</span>
            <span className="nm">{m.name}</span><span className="ct">{m.lessons.length} lessons</span></button>))}</div>
        <div className="lesbox"><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap", marginBottom: 14 }}><h3 style={{ margin: 0 }}>{mod.name} · {mod.lessons.length} lessons</h3>
          <Link className="btn coral sm" href={"/lessons/?m=" + s.open}>Start this module →</Link></div>
          <div className="les">{mod.lessons.map((x, j) => <span key={x.title + j}><b>{String(j + 1).padStart(2, "0")}</b>{x.title}</span>)}</div></div>
      </div></section>

      <section className="sec" data-snap style={{ paddingTop: 0 }}><div className="wrap"><div className="sharew"><div><span className="eyebrow" style={{ background: "#fff", color: "#8A5A00" }}>Studio</span><h2>Every layout gets a link.</h2>
        <p className="para">One link for any layout. Or send it to CodePen.</p></div>
        <div className="sbox"><div className="slink"><span><b>layoutlab.adilaben.com</b>/studio/#{s.disp}-{s.n}-items</span></div>
          <div className="mini" style={cstyle(true)}>{Array.from({ length: s.n }, (_, i) => <i key={i} style={item(i, true)} />)}</div>
          <div className="sbtns"><button className="btn ink sm" onClick={() => { copyText(studioLink); doFlash("link"); }}>{flash === "link" ? "Copied ✓" : "Copy link"}</button>
            <button className="btn line sm" onClick={() => openCodePen("Layout Lab playground", htmlText, codeText + "\n.box{min-height:240px;background:#fff}\n.item{background:#FF6B4A;color:#fff;padding:20px;border-radius:12px}")}>Open in CodePen ↗</button>
            <Link className="btn sm" style={{ background: "#fff" }} href="/studio/">Open the studio →</Link></div></div></div></div></section>

      <section className="sec" data-snap style={{ paddingTop: 0 }}><div className="wrap story"><span className="eyebrow" style={{ background: "#EAE4FF", color: "#5B45C9" }}>Why it exists</span>
        <blockquote>“I built Layout Lab years ago to teach my team CSS layout. When AI tools arrived I used them to add more features, and now it’s free for everyone.”</blockquote>
        <div className="by"><i /><a className="me" href="https://www.adilaben.com" target="_blank" rel="noopener">Aâdila Bendahou</a></div></div></section>
    </>
  );
}
