import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { EN_PRIVACY } from "@/lib/policies";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What the DawaLens app and website collect, where it goes and how to delete it.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <LegalPage doc={EN_PRIVACY} />;
}
