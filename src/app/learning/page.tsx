"use client";
import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** The old /learning address now lives at /lessons and /challenges. */
export default function Page() {
  const router = useRouter();
  useEffect(() => { router.replace("/lessons/"); }, [router]);
  return <div className="wrap" style={{ padding: "60px 0" }}><p>Moved to <Link href="/lessons/">Lessons</Link> and <Link href="/challenges/">Challenges</Link>.</p></div>;
}
