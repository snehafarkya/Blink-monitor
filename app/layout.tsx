import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Fredericka_the_Great } from "next/font/google";
import { Courgette } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const fredericka = Fredericka_the_Great({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-fredericka",
});
const courgette = Courgette({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-courgette",
});

export const metadata: Metadata = {
  title: "Blink Monitor",
  description:
    "Try not blink for 10seconds and prepare to be roasted by a slightly judgmental AI.",

  // icons: {
  //   icon: "icon.png",
  //   shortcut: "icon.png",
  //   apple: "icon.png",
  // },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${fredericka.variable} ${courgette.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
