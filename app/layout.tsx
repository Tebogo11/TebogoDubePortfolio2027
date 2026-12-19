import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidenav from "./ui/nav/sidenav";
import Container from "./ui/generic/container";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tebogo Dube",
  description: "Tebogo Dube's portfolio",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex h-dvh min-h-0 w-full min-w-0 flex-col overflow-hidden bg-orange-500 md:flex-row gap-[10px]">
        <Sidenav />
        <Container className="flex min-h-0 min-w-0 w-full max-w-[100svw] flex-1 flex-col overflow-y-auto">
          {children}
        </Container>
      </body>
    </html>
  );
}
