import type { Metadata } from "next";
import Challenges from "@/components/lab/Challenges";

export const metadata: Metadata = { title: "Challenges", description: "Six Flexbox and CSS Grid quiz levels with live previews, then a free certificate with your name. Plus a practice mode: match the shadows." };

export default function Page() {
  return <Challenges />;
}
