import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { EN_CONTACT } from "@/lib/policies";

export const metadata: Metadata = {
  title: "Help and contact",
  description: "How to reach DawaLens.",
  alternates: { canonical: "/support" },
};

export default function SupportPage() {
  return <LegalPage doc={EN_CONTACT} />;
}
