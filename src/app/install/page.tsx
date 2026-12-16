import type { Metadata } from "next";
import { InstallPage } from "@/components/InstallPage";

export const metadata: Metadata = {
  title: "Install · Instalar · Indie Birthday",
};

export default function Page() {
  return <InstallPage />;
}
