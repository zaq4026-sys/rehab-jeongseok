import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: false,
      follow: true,
    },
  },
};

/** 일정 조회 앱 문서 경로 전체에 검색 제외 메타데이터를 적용합니다. */
export default function CalendarAppLayout({ children }: { children: ReactNode }) {
  return children;
}
