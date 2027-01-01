"use client";
import React, { useCallback, useRef, useState } from "react";

export const COL = ["#FF6B4A", "#FFC83D", "#2BB673", "#A897FF", "#5AAEFF", "#FF8FB8", "#FF9F43", "#7BD389"];
export const cl = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
export const SITE = "https://www.adilaben.com";
export const GH = "https://github.com/adilaben/css-layout";

/** useState with object merge, like a class component's setState. */
export function useMerge<T extends object>(init: T | (() => T)) {
  const [s, setS] = useState<T>(init);
  const ref = useRef(s);
  ref.current = s;
  const set = useCallback((p: Partial<T> | ((prev: T) => Partial<T>)) => {
    setS((prev) => ({ ...prev, ...(typeof p === "function" ? p(prev) : p) }));
  }, []);
  return [s, set, ref] as const;
}

export function Opts<V extends string | number>({ list, cur, onPick, label }: { list: readonly V[]; cur: V; onPick: (v: V) => void; label?: (v: V) => string }) {
  return (
    <div className="opts">
      {list.map((v) => (
        <button key={String(v)} className={v === cur ? "on" : ""} onClick={() => onPick(v)} aria-pressed={v === cur}>
          {label ? label(v) : String(v)}
        </button>
      ))}
    </div>
  );
}

export function Stepper({ value, onDown, onUp, unit = "", label }: { value: number | string; onDown: () => void; onUp: () => void; unit?: string; label: string }) {
  return (
    <div className="stp">
      <button onClick={onDown} aria-label={"Less " + label}>−</button>
      <span>{value}{unit}</span>
      <button onClick={onUp} aria-label={"More " + label}>+</button>
    </div>
  );
}

export function Range({ name, value, min, max, unit = "px", onChange }: { name: string; value: number; min: number; max: number; unit?: string; onChange: (v: number) => void }) {
  return (
    <div className="rg">
      <span className="pn">{name}</span>
      <input type="range" min={min} max={max} value={value} aria-label={name} onChange={(e) => onChange(parseInt(e.target.value, 10) || 0)} />
      <b>{value}{unit}</b>
    </div>
  );
}

export function copyText(text: string) {
  try { void navigator.clipboard.writeText(text); } catch { /* clipboard blocked */ }
}

/** Opens CodePen with the given HTML and CSS, using CodePen's prefill endpoint. */
export function openCodePen(title: string, html: string, css: string) {
  const form = document.createElement("form");
  form.method = "POST"; form.action = "https://codepen.io/pen/define"; form.target = "_blank";
  const input = document.createElement("input");
  input.type = "hidden"; input.name = "data";
  input.value = JSON.stringify({ title, html, css: "body{font-family:system-ui;margin:0;padding:16px}\n" + css });
  form.appendChild(input); document.body.appendChild(form); form.submit(); form.remove();
}

export function downloadText(name: string, text: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
  a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

export function useFlash(ms = 1500) {
  const [on, setOn] = useState<string | null>(null);
  const t = useRef<ReturnType<typeof setTimeout>>();
  const flash = useCallback((key: string) => { setOn(key); clearTimeout(t.current); t.current = setTimeout(() => setOn(null), ms); }, [ms]);
  return [on, flash] as const;
}
