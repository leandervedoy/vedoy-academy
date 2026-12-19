import type { Metadata } from "next";
import "./globals.css";
import "./simulators.css";
export const metadata: Metadata = {
  title: "Vedoy Academy – Lær i ditt eget tempo",
  description: "Praktiske kurs, interaktive øvelser og læring som passer deg.",
  icons: { icon: "/academy-logo.png" },
};
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="nb"><body>{children}</body></html>;
}
