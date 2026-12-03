import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { EN_TERMS } from "@/lib/policies";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms for using DawaLens.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <LegalPage doc={EN_TERMS} />;
}
