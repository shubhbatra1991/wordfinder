import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ClueChain",
  description: "A mobile-first word-chain clue puzzle game."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
