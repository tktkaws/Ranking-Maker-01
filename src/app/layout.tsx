import type { Metadata } from "next";
import { allFontsClassName } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ranking Maker",
  description: "テキストを貼り付けてランキング画像を作成・シェア",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={allFontsClassName}>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
