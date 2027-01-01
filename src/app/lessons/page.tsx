import type { Metadata } from "next";
import { Suspense } from "react";
import Lessons from "@/components/lab/Lessons";

export const metadata: Metadata = { title: "Lessons", description: "Interactive Flexbox and Grid lessons: click a value, watch the boxes move, then do a small task to finish each lesson." };

export default function Page() {
  return <Suspense><Lessons /></Suspense>;
}
