import type { Metadata } from "next";
import "./globals.css";

// 브라우저 탭과 검색 결과에 보이는 이름·설명이에요. 내 서비스에 맞게 바꿔 주세요.
export const metadata: Metadata = {
  title: "신해나 | UI/UX Designer Portfolio",
  description: "웹 플랫폼의 구축·리뉴얼·운영을 모두 경험한 UI/UX 웹디자이너 신해나의 포트폴리오",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
