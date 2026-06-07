import { PanelShell } from "@/components/panel/PanelShell";
import "./globals.css";

export const metadata = {
  title: "Yönetim Paneli",
};

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return <PanelShell>{children}</PanelShell>;
}
