import type { Metadata } from "next";
import { DeleteAccountForm } from "@/components/ui/DeleteAccountForm";
import { LegalPage } from "@/components/ui/LegalPage";
import { EN_DELETE } from "@/lib/policies";

export const metadata: Metadata = {
  title: "Delete your account",
  description: "How to delete your DawaLens account and the information saved with it.",
  alternates: { canonical: "/delete-account" },
};

export default function DeleteAccountPage() {
  return <LegalPage doc={EN_DELETE} action={<DeleteAccountForm />} />;
}
