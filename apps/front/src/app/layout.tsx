import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ToasterProvider } from "@/components/providers/toaster-provider";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import { NuqsAdapter } from "nuqs/adapters/next/app";
import { Suspense } from "react";
// biome-ignore lint/style/useComponentExportOnlyModules: Next.js layout metadata lives next to components by design.
export const metadata: Metadata = {
  title: "URI Store",
  description:
    "Descubra lançamentos, clássicos e coleções exclusivas da URI Store.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-zinc-50 text-zinc-900 antialiased`}
      >
        <NuqsAdapter>
          <div className="flex min-h-screen flex-col">
            <Suspense>
              <Header />
            </Suspense>
            <main className="flex-1 bg-linear-to-b from-white via-white to-zinc-50">
              {children}
            </main>
            <Suspense>
              <Footer />
            </Suspense>
          </div>
          <ToasterProvider />
        </NuqsAdapter>
      </body>
    </html>
  );
}
