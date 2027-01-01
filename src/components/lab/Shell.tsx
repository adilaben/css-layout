"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GH, SITE } from "./ui";

const NAV = [["/lessons/", "Lessons"], ["/challenges/", "Challenges"], ["/studio/", "Studio"]] as const;

export default function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname() || "/";
  const cur = (href: string) => (path.startsWith(href.replace(/\/$/, "")) ? "cur" : "");
  return (
    <div className={"ll" + (path === "/" ? " ll-home" : "")}>
      <a className="skip" href="#main">Skip to content</a>
      <div className="wrap" data-snap>
        <nav className="top" aria-label="Main">
          <Link className="logo" href="/" style={{ textDecoration: "none" }}><span className="mk"><i /><i /><i /><i /></span>Layout Lab</Link>
          <div className="links">
            {NAV.map(([href, label]) => <Link key={href} href={href} className={cur(href)}>{label}</Link>)}
            <a href={GH} target="_blank" rel="noopener">GitHub</a>
            <Link className="btn ink sm" href="/lessons/">Start learning</Link>
          </div>
        </nav>
        <div className="mnav">
          <Link href="/" className={path === "/" ? "cur" : ""}>Home</Link>
          {NAV.map(([href, label]) => <Link key={href} href={href} className={cur(href)}>{label}</Link>)}
        </div>
      </div>
      <main id="main">{children}</main>
      <div className="wrap">
        <footer className="foot">
          <span>Layout Lab · made by <a className="me" href={SITE} target="_blank" rel="noopener">Aâdila Bendahou</a></span>
          <span className="fl">
            {NAV.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
            <a className="me" href={SITE} target="_blank" rel="noopener">adilaben.com</a>
            <a href={GH} target="_blank" rel="noopener">GitHub</a>
          </span>
        </footer>
      </div>
    </div>
  );
}
