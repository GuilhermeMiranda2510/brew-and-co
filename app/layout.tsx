import type { Metadata } from "next";
import { Josefin_Sans, DM_Sans } from "next/font/google";
import "./globals.css";

const josefinSans = Josefin_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-josefin",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Brew & Co — Café Especial, Shoreditch",
    template: "%s | Brew & Co",
  },
  description:
    "Brew & Co é um café aconchegante no coração de Shoreditch, Londres. Café especial, comida fresca de temporada e uma recepção calorosa todos os dias.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${josefinSans.variable} ${dmSans.variable} h-full antialiased`}
      style={
        {
          "--font-display": "var(--font-josefin), sans-serif",
          "--font-body": "var(--font-dm-sans), sans-serif",
        } as React.CSSProperties
      }
    >
      <body className="min-h-full flex flex-col bg-[var(--bg)] text-[var(--fg)]">
        {children}
      </body>
    </html>
  );
}
