import type { Metadata } from "next";
import { Nunito, Nunito_Sans } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-nunito-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Foundry — Autonomous Micro-SaaS Factory",
  description:
    "A fully autonomous pipeline that turns ideas into live, deployed micro-SaaS products. Powered by 6 specialized AI agents.",
  openGraph: {
    title: "Foundry",
    description: "Autonomous micro-SaaS, shipped while you sleep.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${nunito.variable} ${nunitoSans.variable}`}>
      <body className="font-body">{children}</body>
    </html>
  );
}
