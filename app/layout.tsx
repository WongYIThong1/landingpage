import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SQLBots - Everything You Need",
  description: "The integrated platform designed to help high-performing teams build, ship, and scale products.",
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased bg-neutral-950 text-neutral-400 font-sans selection:bg-indigo-500/30 selection:text-indigo-200 overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}
