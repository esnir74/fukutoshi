import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "ウレタン防水工事・改修は株式会社FUKUTOSHI｜東京都大田区",
  description: "東京都大田区を拠点に、防水工事・外壁改修・塗装・耐震補強など建物の新築・改修工事を手がける株式会社FUKUTOSHIの公式サイトです。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full">
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
