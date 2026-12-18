import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Kumo Collective ☁️", description: "Toko APK premium, Robux, pulsa & kuota dalam HP virtual kawaii." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="id"><body>{children}</body></html>;
}
