import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy · Política de Privacidade · Indie Birthday" };

export default function Page() {
  return <LegalPage doc="privacy" />;
}
