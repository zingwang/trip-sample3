import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Osaka, Eat & Walk | 오사카 3박 4일",
  description: "3박 4일, 먹고 걷고 또 먹은 오사카 여행 기록",
  keywords: ["오사카 여행", "일본 여행", "오사카 맛집", "도톤보리", "Osaka travel"],
  authors: [{ name: "Osaka Travel Log" }],
  openGraph: {
    title: "Osaka, Eat & Walk",
    description: "3박 4일, 먹고 걷고 또 먹은 오사카 여행",
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
