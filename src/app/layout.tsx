import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "ROHI SYSTEM", template: "%s | ROHI SYSTEM" },
  description:
    "ROHI SYSTEM — plataforma digital para restaurantes. Protótipo de fundação com dados sintéticos.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0B1220" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt">
      <body>{children}</body>
    </html>
  );
}
