import type { Metadata } from "next";
import "./globals.css";  
import Navbar from "./components/Navbar";

export const metadata: Metadata = {
  title: "KoOperation — Jasa Website & Aplikasi untuk UMKM",
  description: "Kami membantu UMKM Indonesia hadir secara digital dengan website dan aplikasi profesional yang terjangkau.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}