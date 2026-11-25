import type { Metadata } from "next";
import { FitGuide } from "@/components/sections/FitGuide";

export const metadata: Metadata = { title: "Fit guide", description: "Find your hat size in thirty seconds: S 54–55, M 56–57, L 58–59, XL 60–61 cm." };

export default function FitPage() {
  return <FitGuide standalone />;
}
