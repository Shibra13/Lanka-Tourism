import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--display" });
const body = Figtree({ subsets: ["latin"] });
export const metadata: Metadata = { title: "Sri Lanka Travel Guide", description: "Chat about places to visit in Sri Lanka" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={display.variable}><body className={body.className}>{children}</body></html>;
}
