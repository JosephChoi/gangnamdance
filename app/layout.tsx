import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dance Studio | 강남 뉴욕 스타일 무용 교습소",
  description: "강남역 인근 모던하고 세련된 뉴욕 스타일 무용 교습소. 발레, 현대무용, 힙합, 재즈 댄스 전문 교육.",
  keywords: ["무용학원", "댄스학원", "발레", "현대무용", "힙합", "재즈댄스", "강남", "뉴욕스타일"],
  openGraph: {
    title: "Dance Studio | 강남 뉴욕 스타일 무용 교습소",
    description: "강남역 인근 모던하고 세련된 뉴욕 스타일 무용 교습소",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${inter.variable} ${playfair.variable}`}>
      <body className="antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
