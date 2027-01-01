"use client";
import { useEffect, useRef } from "react";
import { COL, Opts, Range, Stepper, cl, copyText, downloadText, openCodePen, useFlash, useMerge } from "./ui";

type Zone = { id: string; name: string; x1: number; y1: number; x2: number; y2: number; c: string };
type Node = { id: string; label: string; c: string; kids: string[]; box: boolean; dir: string; wrap: string; jc: string; ai: string; ac: string; gap: number; pad: number; grow: number; shrink: number; basis: string; self: string; order: number; w: string };
type Nodes = Record<string, Node>;
type Tab = "css" | "html" | "tw";
type Mode = "grid" | "flex" | "pos";
type S = {
  mode: Mode; tpl: string; cols: number; rows: number; cg: number; rg: number; pad: number; zones: Zone[]; sel: string | null; tmp: { x1: number; y1: number; x2: number; y2: number } | null; nid: number;
  nodes: Nodes; edit: string; item: string | null; fid: number; dragging: string | null; pos: string; top: number; left: number; z: number; tab: Tab; code: boolean;
};

const TPL: Record<string, { label: string; cols: number; rows: number; z: [string, number, number, number, number][] }> = {
  holy: { label: "Holy grail", cols: 6, rows: 4, z: [["header", 1, 1, 6, 1], ["sidebar", 1, 2, 1, 3], ["main", 2, 2, 5, 3], ["aside", 6, 2, 6, 3], ["footer", 1, 4, 6, 4]] },
  dash: { label: "Dashboard", cols: 6, rows: 4, z: [["nav", 1, 1, 1, 4], ["stats", 2, 1, 6, 1], ["chart", 2, 2, 4, 3], ["feed", 5, 2, 6, 4], ["table", 2, 4, 4, 4]] },
  gallery: { label: "Gallery", cols: 6, rows: 4, z: [["hero", 1, 1, 3, 2], ["one", 4, 1, 4, 1], ["two", 5, 1, 6, 1], ["three", 4, 2, 6, 2], ["four", 1, 3, 2, 4], ["five", 3, 3, 6, 4]] },
  blank: { label: "Blank", cols: 6, rows: 4, z: [] },
};
const mkZones = (id: string): Zone[] => TPL[id].z.map(([name, x1, y1, x2, y2], i) => ({ id: "z" + i, name, x1, y1, x2, y2, c: COL[i % COL.length] }));
const NODE = (id: string, label: string, c: string, extra: Partial<Node> = {}): Node => ({ id, label, c, kids: [], box: false, dir: "row", wrap: "nowrap", jc: "flex-start", ai: "stretch", ac: "normal", gap: 10, pad: 10, grow: 0, shrink: 1, basis: "auto", self: "auto", order: 0, w: "auto", ...extra });
const FLEX0 = (): Nodes => ({
  main: NODE("main", "Main container", "#5AAEFF", { box: true, kids: ["i1", "i2", "i3", "i4"], gap: 12, pad: 14 }),
  i1: NODE("i1", "Item 1", COL[0]), i2: NODE("i2", "Item 2", COL[1], { grow: 1 }),
  i3: NODE("i3", "Box 3", COL[3], { box: true, kids: ["i5", "i6"], dir: "column", gap: 8, pad: 8, w: "180px" }), i4: NODE("i4", "Item 4", COL[2]),
  i5: NODE("i5", "Item 5", COL[4]), i6: NODE("i6", "Item 6", COL[5]),
});
const parentOf = (n: Nodes, id: string) => Object.values(n).find((x) => x.kids.includes(id));
const TWV: Record<string, string> = { "flex-start": "start", "flex-end": "end", center: "center", "space-between": "between", "space-around": "around", "space-evenly": "evenly", stretch: "stretch", baseline: "baseline", normal: "normal" };
const SH: Record<string, string> = { "flex-start": "start", "flex-end": "end", "space-between": "between", "space-around": "around", "space-evenly": "evenly", "row-reverse": "row-rev", "column-reverse": "col-rev", "wrap-reverse": "wrap-rev" };
const slug = (n: Node) => (n.id === "main" ? "container" : n.label.toLowerCase().replace(/\s+/g, "-"));
const POS_TIP: Record<string, string> = {
  static: "static ignores top, left and z-index. The box stays in the normal flow.",
  relative: "relative moves the box from where it would normally sit. The dashed outline is its original spot, and the space stays reserved.",
  absolute: "absolute takes the box out of the flow. Box 3 slides into the gap, and top and left now count from the canvas.",
  sticky: "sticky behaves like relative until you scroll past it, then it sticks.",
};

/** A picker whose every button is a tiny live flexbox using that value. */
function IconPicker({ kind, list, cur, onPick }: { kind: "dir" | "wrap" | "jc" | "ai" | "ac"; list: string[]; cur: string; onPick: (v: string) => void }) {
  return (
    <div className="ips">{list.map((v) => {
      let box: React.CSSProperties = {}, n = 3, bar = (k: number): React.CSSProperties => ({ background: COL[k] });
      if (kind === "dir") { const c = v.startsWith("col"); box = { flexDirection: v as "row", gap: 2, alignItems: "center", justifyContent: "center" }; bar = (k) => ({ width: c ? 14 : 6, height: c ? 4 : 10, background: COL[k] }); }
      if (kind === "wrap") { n = 5; box = { flexWrap: v as "wrap", gap: 2, alignContent: "flex-start", width: 30 }; bar = (k) => ({ width: 8, height: 5, flex: "none", background: COL[k % 3] }); }
      if (kind === "jc") { box = { justifyContent: v, alignItems: "center" }; bar = (k) => ({ width: 5, height: 9, flex: "none", background: COL[k] }); }
      if (kind === "ai") { box = { alignItems: v, justifyContent: "center", gap: 2 }; bar = (k) => ({ width: 6, flex: "none", ...(v === "stretch" ? {} : { height: [8, 14, 5][k] }), background: COL[k] }); }
      if (kind === "ac") { n = 4; const st = v === "stretch" || v === "normal"; box = { flexWrap: "wrap", alignContent: v === "normal" ? "stretch" : v, gap: 2, width: 30 }; bar = (k) => ({ width: 12, flex: "none", ...(st ? { minHeight: 4 } : { height: 4 }), background: COL[k] }); }
      return (
        <button key={v} className={"ip " + (v === cur ? "on" : "")} title={v} aria-label={v} aria-pressed={v === cur} onClick={() => onPick(v)}>
          <span className="ipbox" style={box}>{Array.from({ length: n }, (_, k) => <i key={k} style={bar(k)} />)}</span><small>{SH[v] || v}</small>
        </button>);
    })}</div>
  );
}

export default function Studio() {
  const [s, set, ref] = useMerge<S>({
    mode: "grid", tpl: "holy", cols: 6, rows: 4, cg: 10, rg: 10, pad: 12, zones: mkZones("holy"), sel: "z2", tmp: null, nid: 20,
    nodes: FLEX0(), edit: "main", item: null, fid: 10, dragging: null, pos: "relative", top: 20, left: 30, z: 1, tab: "css", code: true,
  });
  const [flash, doFlash] = useFlash();
  const gboxRef = useRef<HTMLDivElement>(null);

  // restore a shared layout from the link
  useEffect(() => {
    try {
      const h = decodeURIComponent(window.location.hash.slice(1)); if (!h) return;
      const d = JSON.parse(atob(h));
      if (d.m === "grid") set({ mode: "grid", tpl: "", cols: d.cols, rows: d.rows, cg: d.cg, rg: d.rg, pad: d.pad, zones: (d.z as [string, number, number, number, number, string][]).map(([name, x1, y1, x2, y2, c], i) => ({ id: "z" + i, name, x1, y1, x2, y2, c })), sel: null });
      if (d.m === "flex" && d.nodes) set({ mode: "flex", nodes: d.nodes, edit: "main", item: null, fid: 100 });
      if (d.m === "flex" && !d.nodes) { const n = FLEX0(); n.main = { ...n.main, dir: d.dir || "row", jc: d.jc || "flex-start", ai: d.ai || "stretch", gap: d.gap ?? 12, kids: [] };
        for (let k = 0; k < (d.n || 4); k++) { const id = "h" + k; n[id] = NODE(id, "Item " + (k + 1), COL[k % COL.length]); n.main.kids.push(id); }
        delete n.i1; delete n.i2; delete n.i3; delete n.i4; delete n.i5; delete n.i6; set({ mode: "flex", nodes: n, edit: "main", item: null, fid: 100 }); }
      if (d.m === "pos") set({ mode: "pos", pos: d.pos, top: d.top, left: d.left, z: d.z });
    } catch { /* not a studio link */ }
  }, [set]);

  // ---------- grid ----------
  const cellAt = (r: DOMRect, ev: PointerEvent | React.PointerEvent) => {
    const st = ref.current;
    const cw = (r.width - 2 * st.pad - (st.cols - 1) * st.cg) / st.cols, ch = (r.height - 2 * st.pad - (st.rows - 1) * st.rg) / st.rows;
    return { x: cl(Math.floor((ev.clientX - r.left - st.pad + st.cg / 2) / (cw + st.cg)) + 1, 1, st.cols), y: cl(Math.floor((ev.clientY - r.top - st.pad + st.rg / 2) / (ch + st.rg)) + 1, 1, st.rows) };
  };
  const gDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const t = e.target as HTMLElement;
    if (e.button > 0 || t.closest(".zx")) return;
    e.preventDefault();
    const r = e.currentTarget.getBoundingClientRect(), c0 = cellAt(r, e);
    const zEl = t.closest("[data-z]"), hEl = t.closest("[data-h]");
    let mv: (ev: PointerEvent) => void;
    if (hEl) {
      const id = hEl.getAttribute("data-h")!; set({ sel: id });
      mv = (ev) => { const c = cellAt(r, ev); set((p) => ({ zones: p.zones.map((z) => (z.id === id ? { ...z, x2: Math.max(z.x1, c.x), y2: Math.max(z.y1, c.y) } : z)) })); };
    } else if (zEl) {
      const id = zEl.getAttribute("data-z")!, z0 = ref.current.zones.find((z) => z.id === id)!, ox = c0.x - z0.x1, oy = c0.y - z0.y1, w = z0.x2 - z0.x1, h = z0.y2 - z0.y1;
      set({ sel: id });
      mv = (ev) => { const c = cellAt(r, ev); set((p) => { const x1 = cl(c.x - ox, 1, p.cols - w), y1 = cl(c.y - oy, 1, p.rows - h); return { zones: p.zones.map((z) => (z.id === id ? { ...z, x1, y1, x2: x1 + w, y2: y1 + h } : z)) }; }); };
    } else {
      set({ tmp: { x1: c0.x, y1: c0.y, x2: c0.x, y2: c0.y }, sel: null });
      mv = (ev) => { const c = cellAt(r, ev); set((p) => ({ tmp: p.tmp && { ...p.tmp, x2: c.x, y2: c.y } })); };
    }
    const up = () => {
      window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up);
      set((p) => {
        if (!p.tmp) return {};
        const tt = p.tmp, id = "z" + p.nid, n = p.zones.length;
        const z: Zone = { id, name: "box-" + (n + 1), x1: Math.min(tt.x1, tt.x2), y1: Math.min(tt.y1, tt.y2), x2: Math.max(tt.x1, tt.x2), y2: Math.max(tt.y1, tt.y2), c: COL[n % COL.length] };
        return { tmp: null, zones: [...p.zones, z], sel: id, nid: p.nid + 1, tpl: "" };
      });
    };
    window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up);
  };
  const zones = s.zones.filter((z) => z.x1 <= s.cols && z.y1 <= s.rows).map((z) => ({ ...z, x2: Math.min(z.x2, s.cols), y2: Math.min(z.y2, s.rows) }));
  const selZ = zones.find((z) => z.id === s.sel);
  const gGrid: React.CSSProperties = { gridTemplateColumns: `repeat(${s.cols},1fr)`, gridTemplateRows: `repeat(${s.rows},1fr)`, columnGap: s.cg, rowGap: s.rg, padding: s.pad };
  const inTmp = (x: number, y: number) => { const t = s.tmp; return !!t && x >= Math.min(t.x1, t.x2) && x <= Math.max(t.x1, t.x2) && y >= Math.min(t.y1, t.y2) && y <= Math.max(t.y1, t.y2); };
  const updZ = (p: Partial<Zone>) => set({ zones: s.zones.map((z) => (z.id === s.sel ? { ...z, ...p } : z)) });

  // ---------- flex ----------
  const N = s.nodes, ed = N[s.edit] || N.main, it = s.item ? N[s.item] : undefined;
  const upd = (id: string, p: Partial<Node>) => set((prev) => ({ nodes: { ...prev.nodes, [id]: { ...prev.nodes[id], ...p } } }));
  const addTo = (pid: string) => set((prev) => {
    const id = "i" + prev.fid, nn = { ...prev.nodes };
    nn[id] = NODE(id, "Item " + prev.fid, COL[prev.fid % COL.length]);
    nn[pid] = { ...nn[pid], box: true, kids: [...nn[pid].kids, id] };
    return { nodes: nn, fid: prev.fid + 1 };
  });
  const del = (id: string) => set((prev) => {
    const nn = { ...prev.nodes }, p = parentOf(nn, id); if (!p) return {};
    const drop = (x: string) => { (nn[x]?.kids || []).forEach(drop); delete nn[x]; }; drop(id);
    nn[p.id] = { ...p, kids: p.kids.filter((k) => k !== id) };
    return { nodes: nn, item: prev.item === id ? null : prev.item, edit: nn[prev.edit] ? prev.edit : "main" };
  });
  const fDown = (e: React.PointerEvent) => {
    const g = (e.target as HTMLElement).closest("[data-grip]"); if (!g) return;
    e.preventDefault(); e.stopPropagation();
    const id = g.getAttribute("data-grip")!;
    set({ dragging: id });
    const up = (ev: PointerEvent) => {
      window.removeEventListener("pointerup", up);
      const el = document.elementFromPoint(ev.clientX, ev.clientY), t = el?.closest("[data-fid]"), tid = t?.getAttribute("data-fid");
      set((prev) => {
        const par = parentOf(prev.nodes, id);
        if (!par || !tid || tid === id || !par.kids.includes(tid)) return { dragging: null };
        const k = par.kids.filter((x) => x !== id); k.splice(k.indexOf(tid) + (par.kids.indexOf(tid) > par.kids.indexOf(id) ? 1 : 0), 0, id);
        return { dragging: null, nodes: { ...prev.nodes, [par.id]: { ...par, kids: k } } };
      });
    };
    window.addEventListener("pointerup", up);
  };
  const cst = (n: Node): React.CSSProperties => ({ display: "flex", flexDirection: n.dir as "row", flexWrap: n.wrap as "wrap", justifyContent: n.jc, alignItems: n.ai, alignContent: n.ac, gap: n.gap, padding: n.pad });
  const ist = (n: Node, parent: Node): React.CSSProperties => {
    const col = parent.dir.startsWith("column"), st: React.CSSProperties = { flex: `${n.grow} ${n.shrink} ${n.basis}`, alignSelf: n.self, order: n.order };
    if (n.w !== "auto") st[col ? "height" : "width"] = n.w;
    if (n.box) Object.assign(st, { borderColor: n.c, background: n.c + "1f" });
    else Object.assign(st, { background: n.c }, col ? { minHeight: 44 } : { minWidth: 84, minHeight: 64 });
    return st;
  };
  const renderItem = (id: string, parent: Node, lvl: number): React.ReactNode => {
    const n = N[id]; if (!n) return null;
    const stop = (f: () => void) => (e: React.MouseEvent) => { e.stopPropagation(); f(); };
    return (
      <div key={id} className={"fit " + (lvl > 1 ? "kid " : "") + (n.box ? "isbox " : "") + (s.item === id ? "sel " : "") + (s.edit === id ? "edit " : "") + (s.dragging === id ? "drag" : "")}
        data-fid={id} style={ist(n, parent)} onClick={stop(() => set({ item: id }))}>
        <span className="grip" data-grip={id} title="Drag to reorder">⋮⋮</span><span className="fl2">{n.label}</span>
        <span className="ftools">
          <button onClick={stop(() => set({ item: id }))} title="Item properties" aria-label="Item properties">⚙</button>
          {lvl === 1 && <><button title="Edit as a container" aria-label="Edit as a container" onClick={stop(() => { if (!n.box) upd(id, { box: true }); set({ edit: id, item: null }); if (!n.kids.length) { addTo(id); addTo(id); } })}>▣</button>
            <button title="Add a child" aria-label="Add a child" onClick={stop(() => addTo(id))}>+</button></>}
          <button className="del" title="Delete" aria-label="Delete" onClick={stop(() => del(id))}>🗑</button>
        </span>
        {n.box && <div className="fkids" style={cst(n)}>{n.kids.map((k) => renderItem(k, n, 2))}</div>}
      </div>);
  };

  // ---------- code ----------
  type Line = { t: string; k?: string };
  const L = (t: string, k?: string): Line => ({ t, k });
  let code: Line[] = [], tip = "", ctop = "", fname = "layout", html = "", css = "";
  if (s.mode === "grid") {
    fname = "grid-layout"; ctop = `div.grid · ${s.cols} × ${s.rows} · ${zones.length} boxes`; tip = "Drag across cells to draw · drag a box to move · pull the corner to resize";
    css = [".grid {", "  display: grid;", `  grid-template-columns: repeat(${s.cols}, 1fr);`, `  grid-template-rows: repeat(${s.rows}, 1fr);`, `  column-gap: ${s.cg}px;`, `  row-gap: ${s.rg}px;`, `  padding: ${s.pad}px;`, "}"]
      .concat(zones.map((z) => `.${z.name} { grid-column: ${z.x1} / ${z.x2 + 1}; grid-row: ${z.y1} / ${z.y2 + 1}; }`)).join("\n");
    html = ['<div class="grid">'].concat(zones.map((z) => `  <div class="${z.name}">${z.name}</div>`), ["</div>"]).join("\n");
    if (s.tab === "css") code = css.split("\n").map((t) => L(t, /[{}]/.test(t) ? "s" : ""));
    else if (s.tab === "html") code = html.split("\n").map((t) => L(t, t.startsWith("<div class=\"grid") || t === "</div>" ? "t" : ""));
    else code = [L(`<div className="grid grid-cols-${s.cols} grid-rows-${s.rows} gap-x-[${s.cg}px] gap-y-[${s.rg}px] p-[${s.pad}px]">`, "t")]
      .concat(zones.map((z) => L(`  <div className="col-start-${z.x1} col-end-${z.x2 + 1} row-start-${z.y1} row-end-${z.y2 + 1}">${z.name}</div>`)), [L("</div>", "t")]);
  } else if (s.mode === "flex") {
    fname = "flex-layout"; ctop = `div.${slug(ed)} · flex · ${ed.kids.length} items`; tip = "Drag ⋮⋮ to reorder · ⚙ item properties · ▣ edit a box as a container";
    const h: string[] = [], c: string[] = [], tw: Line[] = [];
    const walkH = (id: string, d: number) => { const n = N[id], p = "  ".repeat(d); if (n.box) { h.push(`${p}<div class="${slug(n)}">`); n.kids.forEach((k) => walkH(k, d + 1)); h.push(p + "</div>"); } else h.push(`${p}<div class="${slug(n)}">${n.label}</div>`); };
    const walkC = (id: string) => { const n = N[id], l: string[] = [];
      if (n.box) { l.push("display: flex;"); if (n.dir !== "row") l.push(`flex-direction: ${n.dir};`); if (n.wrap !== "nowrap") l.push(`flex-wrap: ${n.wrap};`); if (n.jc !== "flex-start") l.push(`justify-content: ${n.jc};`); if (n.ai !== "stretch") l.push(`align-items: ${n.ai};`); if (n.wrap !== "nowrap" && n.ac !== "normal") l.push(`align-content: ${n.ac};`); l.push(`gap: ${n.gap}px;`, `padding: ${n.pad}px;`); }
      if (id !== "main") { if (n.grow || n.shrink !== 1 || n.basis !== "auto") l.push(`flex: ${n.grow} ${n.shrink} ${n.basis};`); if (n.self !== "auto") l.push(`align-self: ${n.self};`); if (n.order) l.push(`order: ${n.order};`); if (n.w !== "auto") l.push(`width: ${n.w};`); }
      if (l.length) { c.push(`.${slug(n)} {`); l.forEach((x) => c.push("  " + x)); c.push("}"); } n.kids.forEach(walkC); };
    const twc = (n: Node) => { const k: string[] = [];
      if (n.box) { k.push("flex"); if (n.dir !== "row") k.push(({ "row-reverse": "flex-row-reverse", column: "flex-col", "column-reverse": "flex-col-reverse" } as Record<string, string>)[n.dir]); if (n.wrap !== "nowrap") k.push(n.wrap === "wrap" ? "flex-wrap" : "flex-wrap-reverse"); k.push("justify-" + TWV[n.jc], "items-" + TWV[n.ai], `gap-[${n.gap}px]`, `p-[${n.pad}px]`); }
      if (n.id !== "main") { if (n.grow) k.push(n.grow === 1 ? "grow" : `grow-[${n.grow}]`); if (n.shrink === 0) k.push("shrink-0"); if (n.basis !== "auto") k.push(`basis-[${n.basis}]`); if (n.self !== "auto") k.push("self-" + TWV[n.self]); if (n.order) k.push(`order-[${n.order}]`); if (n.w !== "auto") k.push(`w-[${n.w}]`); }
      return k.join(" "); };
    const walkT = (id: string, d: number) => { const n = N[id], p = "  ".repeat(d); if (n.box) { tw.push(L(`${p}<div className="${twc(n)}">`, "t")); n.kids.forEach((k) => walkT(k, d + 1)); tw.push(L(p + "</div>", "t")); } else tw.push(L(`${p}<div className="${twc(n)}">${n.label}</div>`)); };
    walkH("main", 0); walkC("main"); walkT("main", 0);
    html = h.join("\n"); css = c.join("\n");
    code = s.tab === "html" ? h.map((t) => L(t, /<div class="(container|box)/.test(t) || t.trim() === "</div>" ? "t" : "")) : s.tab === "css" ? c.map((t) => L(t, /[{}]/.test(t) ? "s" : "")) : tw;
  } else {
    fname = "position"; ctop = "div.box-2 · position: " + s.pos; tip = "Change position, then nudge top and left";
    css = `.box-2 {\n  position: ${s.pos};\n  top: ${s.top}px;\n  left: ${s.left}px;\n  z-index: ${s.z};\n}`; html = '<div class="box-1">1</div>\n<div class="box-2">2</div>\n<div class="box-3">3</div>';
    code = s.tab === "tw" ? [L(`<div className="${s.pos} top-[${s.top}px] left-[${s.left}px] z-[${s.z}]">2</div>`, "t")] : (s.tab === "html" ? html : css).split("\n").map((t) => L(t, /[{}]/.test(t) ? "s" : ""));
  }
  const text = code.map((l) => l.t).join("\n");
  const shareLink = () => {
    const d = s.mode === "grid" ? { m: "grid", cols: s.cols, rows: s.rows, cg: s.cg, rg: s.rg, pad: s.pad, z: zones.map((z) => [z.name, z.x1, z.y1, z.x2, z.y2, z.c]) }
      : s.mode === "flex" ? { m: "flex", nodes: N } : { m: "pos", pos: s.pos, top: s.top, left: s.left, z: s.z };
    const link = window.location.origin + "/studio/#" + encodeURIComponent(btoa(JSON.stringify(d)));
    copyText(link); window.history.replaceState(null, "", link); doFlash("share");
  };
  const previewCss = s.mode === "grid" ? css + "\n.grid{min-height:360px}\n.grid>div{background:#A897FF;color:#fff;border-radius:10px;display:grid;place-items:center}"
    : s.mode === "flex" ? css + "\n.container{min-height:320px;background:#f5f5f5}\n[class^=item]{background:#FF6B4A;color:#fff;padding:20px;border-radius:10px}"
    : css + "\n.box-1,.box-2,.box-3{display:inline-block;width:120px;height:100px;margin:10px;background:#FFC83D}";

  return (
    <div className="stw">
      <div className="sth2"><div className="stt"><h1>Studio</h1>
        <div className="modes">{([["grid", "Grid", "#A897FF"], ["flex", "Flex", "#FF6B4A"], ["pos", "Position", "#2BB673"]] as const).map(([id, label, c]) =>
          <button key={id} className={s.mode === id ? "on" : ""} onClick={() => set({ mode: id })}><i style={{ background: c }} />{label}</button>)}</div></div>
        <div className="sacts">
          {s.mode === "grid" && <><span className="tpl">Start from</span>{Object.entries(TPL).map(([id, t]) => <button key={id} className={"tplb " + (s.tpl === id ? "on" : "")} onClick={() => set({ tpl: id, cols: t.cols, rows: t.rows, zones: mkZones(id), sel: null })}>{t.label}</button>)}</>}
          {s.mode === "flex" && <button className="btn coral sm" onClick={() => addTo(s.edit)}>+ Add item</button>}
          <button className="btn line sm" onClick={() => (s.mode === "grid" ? set({ tpl: "blank", cols: 6, rows: 4, cg: 10, rg: 10, pad: 12, zones: [], sel: null }) : s.mode === "flex" ? set({ nodes: FLEX0(), edit: "main", item: null, fid: 10 }) : set({ pos: "relative", top: 20, left: 30, z: 1 }))}>↺ Reset</button>
        </div></div>

      <div className={"sgrid " + (s.code ? "" : "codeshut")}>
        <aside className="spanel">
          {s.mode === "grid" && <>
            <div className="scard c1"><h4>Grid structure</h4><Range name="columns" value={s.cols} min={1} max={12} unit="" onChange={(v) => set({ cols: v })} /><Range name="rows" value={s.rows} min={1} max={8} unit="" onChange={(v) => set({ rows: v })} /></div>
            <div className="scard c2"><h4>Gap &amp; padding</h4><Range name="column gap" value={s.cg} min={0} max={40} onChange={(v) => set({ cg: v })} /><Range name="row gap" value={s.rg} min={0} max={40} onChange={(v) => set({ rg: v })} /><Range name="padding" value={s.pad} min={0} max={40} onChange={(v) => set({ pad: v })} /></div>
            {selZ ? <div className="scard c3"><h4>Selected box</h4>
              <div className="zname"><i style={{ background: selZ.c }} /><input value={selZ.name} aria-label="Box name" spellCheck={false} onChange={(e) => updZ({ name: (e.target.value || "").toLowerCase().replace(/[^a-z0-9-]/g, "-").slice(0, 16) || "box" })} />
                <button className="zdel" onClick={() => set({ zones: s.zones.filter((z) => z.id !== s.sel), sel: null })}>Delete</button></div>
              <div className="zmeta mono">grid-column: {selZ.x1} / {selZ.x2 + 1}<br />grid-row: {selZ.y1} / {selZ.y2 + 1}</div>
              <div className="sw6">{COL.slice(0, 6).map((c) => <button key={c} className={selZ.c === c ? "on" : ""} style={{ background: c }} aria-label="Colour" onClick={() => updZ({ c })} />)}</div></div>
              : <div className="scard c3 tipc2"><h4>How it works</h4><p><b>Drag across cells</b> to draw a box.</p><p><b>Drag a box</b> to move it.</p><p><b>Pull its corner</b> to resize.</p></div>}
          </>}
          {s.mode === "flex" && <>
            <div className="editing"><span>Editing</span><b>{ed.label}</b>{s.edit !== "main" && <button onClick={() => set({ edit: "main", item: null })}>← Main container</button>}</div>
            {it ? <div className="scard c3"><h4>{it.label} <button className="xsm" onClick={() => set({ item: null })}>Close</button></h4>
              <div className="prop"><span className="pn">flex-grow</span><Stepper label="grow" value={it.grow} onDown={() => upd(it.id, { grow: cl(it.grow - 1, 0, 5) })} onUp={() => upd(it.id, { grow: cl(it.grow + 1, 0, 5) })} /></div>
              <div className="prop"><span className="pn">flex-shrink</span><Stepper label="shrink" value={it.shrink} onDown={() => upd(it.id, { shrink: cl(it.shrink - 1, 0, 5) })} onUp={() => upd(it.id, { shrink: cl(it.shrink + 1, 0, 5) })} /></div>
              <span className="pn">flex-basis</span><Opts list={["auto", "80px", "120px", "200px"]} cur={it.basis} onPick={(v) => upd(it.id, { basis: v })} />
              <span className="pn">align-self</span><Opts list={["auto", "flex-start", "center", "flex-end", "stretch"]} cur={it.self} onPick={(v) => upd(it.id, { self: v })} />
              <div className="prop"><span className="pn">order</span><Stepper label="order" value={it.order} onDown={() => upd(it.id, { order: cl(it.order - 1, -3, 5) })} onUp={() => upd(it.id, { order: cl(it.order + 1, -3, 5) })} /></div>
              <span className="pn">width</span><Opts list={["auto", "80px", "140px", "220px"]} cur={it.w} onPick={(v) => upd(it.id, { w: v })} /></div>
              : <>
                <div className="scard c1"><h4>Direction &amp; wrap</h4><span className="pn">flex-direction</span><IconPicker kind="dir" list={["row", "row-reverse", "column", "column-reverse"]} cur={ed.dir} onPick={(v) => upd(ed.id, { dir: v })} />
                  <span className="pn">flex-wrap</span><IconPicker kind="wrap" list={["nowrap", "wrap", "wrap-reverse"]} cur={ed.wrap} onPick={(v) => upd(ed.id, { wrap: v })} /></div>
                <div className="scard c2"><h4>Spread &amp; align</h4><span className="pn">justify-content</span><IconPicker kind="jc" list={["flex-start", "center", "flex-end", "space-between", "space-around", "space-evenly"]} cur={ed.jc} onPick={(v) => upd(ed.id, { jc: v })} />
                  <span className="pn">align-items</span><IconPicker kind="ai" list={["stretch", "flex-start", "center", "flex-end"]} cur={ed.ai} onPick={(v) => upd(ed.id, { ai: v })} /></div>
                <div className="scard c3"><h4>Lines &amp; spacing</h4><span className="pn">align-content <em>{ed.wrap === "nowrap" ? "(needs wrap)" : ""}</em></span>
                  <IconPicker kind="ac" list={["normal", "flex-start", "center", "flex-end", "space-between", "stretch"]} cur={ed.ac} onPick={(v) => upd(ed.id, { ac: v })} />
                  <Range name="gap" value={ed.gap} min={0} max={40} onChange={(v) => upd(ed.id, { gap: v })} /><Range name="padding" value={ed.pad} min={0} max={40} onChange={(v) => upd(ed.id, { pad: v })} /></div>
              </>}
          </>}
          {s.mode === "pos" && <>
            <div className="scard c1"><h4>Box 2</h4><span className="pn">position</span><Opts list={["static", "relative", "absolute", "sticky"]} cur={s.pos} onPick={(v) => set({ pos: v })} />
              <div className="prop"><span className="pn">top</span><Stepper label="top" value={s.top} unit="px" onDown={() => set({ top: cl(s.top - 10, -60, 160) })} onUp={() => set({ top: cl(s.top + 10, -60, 160) })} /></div>
              <div className="prop"><span className="pn">left</span><Stepper label="left" value={s.left} unit="px" onDown={() => set({ left: cl(s.left - 10, -60, 260) })} onUp={() => set({ left: cl(s.left + 10, -60, 260) })} /></div>
              <div className="prop"><span className="pn">z-index</span><Stepper label="z-index" value={s.z} onDown={() => set({ z: cl(s.z - 1, -1, 5) })} onUp={() => set({ z: cl(s.z + 1, -1, 5) })} /></div></div>
            <div className="scard c3 tipc2"><h4>What to notice</h4><p>{POS_TIP[s.pos]}</p></div>
          </>}
        </aside>

        <section className="smain"><div className="canvas2"><div className="ctop2"><span className="mono">{ctop}</span><span className="tipline">{tip}</span></div>
          {s.mode === "grid" && <div className="gbox" ref={gboxRef} onPointerDown={gDown}>
            <div className="gl" style={gGrid}>{Array.from({ length: s.cols * s.rows }, (_, i) => <i key={i} className={"gcell2 " + (inTmp((i % s.cols) + 1, Math.floor(i / s.cols) + 1) ? "hl" : "")} />)}</div>
            <div className="gl zl" style={gGrid}>{zones.map((z) => (
              <div key={z.id} className={"zone " + (z.id === s.sel ? "sel" : "")} data-z={z.id} style={{ gridColumn: `${z.x1} / ${z.x2 + 1}`, gridRow: `${z.y1} / ${z.y2 + 1}`, background: z.c }}>
                <b>{z.name}</b><small className="mono">{z.x2 - z.x1 + 1}×{z.y2 - z.y1 + 1}</small>
                <button className="zx" aria-label={"Remove " + z.name} onClick={(e) => { e.stopPropagation(); set({ zones: s.zones.filter((x) => x.id !== z.id), sel: null }); }}>✕</button><span className="zh" data-h={z.id} /></div>))}
              {s.tmp && <div className="ztmp" style={{ gridColumn: `${Math.min(s.tmp.x1, s.tmp.x2)} / ${Math.max(s.tmp.x1, s.tmp.x2) + 1}`, gridRow: `${Math.min(s.tmp.y1, s.tmp.y2)} / ${Math.max(s.tmp.y1, s.tmp.y2) + 1}` }}>
                <span className="mono">{Math.abs(s.tmp.x2 - s.tmp.x1) + 1} × {Math.abs(s.tmp.y2 - s.tmp.y1) + 1}</span></div>}
            </div></div>}
          {s.mode === "flex" && <div className={"fbox " + (s.edit === "main" ? "edit" : "")} style={cst(N.main)} onPointerDown={fDown} onClick={() => set({ edit: "main", item: null })}>
            {N.main.kids.map((k) => renderItem(k, N.main, 1))}</div>}
          {s.mode === "pos" && <div className="pbox">{[0, 1, 2].map((k) => (
            <div key={k} className="pit" style={k === 1 ? { background: COL[k], position: s.pos as "relative", top: s.top, left: s.left, zIndex: s.z, boxShadow: "0 0 0 3px #1B1B1F" } : { background: COL[k], position: "relative", zIndex: 0 }}>{k + 1}</div>))}
            <div className="pghost" style={{ display: s.pos === "relative" || s.pos === "sticky" ? "block" : "none" }} /></div>}
        </div></section>

        <div className="codebar">{!s.code ? <button className="crail" onClick={() => set({ code: true })} title="Show the code"><span className="mono">&lt;/&gt;</span><b>Code</b><i>‹</i></button> : <>
          <div className="cbh"><div className="cbtop"><span className="mono">Code</span><button className="chide" onClick={() => set({ code: false })}>Hide ›</button></div>
            <div className="ctabs">{([["css", "CSS"], ["html", "HTML"], ["tw", "Tailwind JSX"]] as const).map(([id, label]) => <button key={id} className={s.tab === id ? "on" : ""} onClick={() => set({ tab: id })}>{label}</button>)}</div>
            <div className="cbtn"><button onClick={() => { copyText(text); doFlash("copy"); }}>{flash === "copy" ? "Copied ✓" : "Copy"}</button>
              <button onClick={() => downloadText(fname + (s.tab === "css" ? ".css" : s.tab === "html" ? ".html" : ".jsx"), text)}>Download</button>
              <button onClick={shareLink}>{flash === "share" ? "Link copied ✓" : "Share"}</button>
              <button onClick={() => openCodePen("Layout Lab · " + fname, html, previewCss)}>CodePen ↗</button></div></div>
          <div className="code2">{code.map((l, i) => <div key={i} className={l.k || ""}>{l.t}</div>)}</div></>}</div>
      </div>
    </div>
  );
}
