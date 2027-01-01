import type { Metadata } from "next";
import Studio from "@/components/lab/Studio";

export const metadata: Metadata = { title: "Studio", description: "Draw CSS Grid layouts by dragging across cells, build nested Flexbox layouts, and copy the CSS, HTML or Tailwind. Share any layout with a link." };

export default function Page() {
  return <Studio />;
}
