import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "terrylog - 프론트엔드 개발자 Terry의 기술 블로그",
    template: "%s | terrylog",
  },
  description:
    "React, Next.js, TypeScript를 다루는 프론트엔드 개발자 Terry의 블로그 및 포트폴리오 입니다.",

  keywords: [
    "프론트엔드",
    "개발자",
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "웹 개발",
    "기술 블로그",
    "terrylog",
    "Terry",
  ],

  authors: [{ name: "Terry", url: "https://terrylog.dev" }],
  creator: "Terry",
  publisher: "terrylog",

  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "https://terrylog.dev",
    siteName: "terrylog",
    title: "terrylog - 프론트엔드 개발자 Terry의 기술 블로그",
    description:
      "React, Next.js, TypeScript를 다루는 프론트엔드 개발자의 블로그 및 포트폴리오 사이트",
    images: [
      {
        url: "https://terrylog.dev/cheetah-og.jpeg",
        width: 1200,
        height: 630,
        alt: "terrylog - 프론트엔드 개발자 Terry의 기술 블로그",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  alternates: {
    canonical: "https://terrylog.dev",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
