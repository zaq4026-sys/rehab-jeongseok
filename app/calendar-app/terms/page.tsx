import type { Metadata } from "next";
import Link from "next/link";
import {
  PolicySection,
  ScheduleViewerHero,
} from "@/components/apps/ScheduleViewerLayout";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "이용약관 — 재활의정석 일정 조회",
  description:
    "재활의정석 일정 조회 앱의 목적, 사용 범위, Google Calendar 권한, 이용 중단 기준을 안내합니다.",
  alternates: { canonical: "/calendar-app/terms" },
  openGraph: {
    title: "이용약관 — 재활의정석 일정 조회",
    description: "Google Calendar 읽기 전용 앱 이용 기준",
    url: "/calendar-app/terms",
  },
};

/** 재활의정석 일정 조회 앱의 내부 운영 목적과 이용 조건을 설명합니다. */
export default function ScheduleViewerTermsPage() {
  return (
    <main className="bg-ivory">
      <ScheduleViewerHero
        eyebrow="TERMS OF SERVICE · LAST UPDATED 2026.09.28"
        title="이용약관"
        description="이 약관은 재활의정석 일정 조회 앱의 목적과 이용 범위, Google Calendar 연결과 중단 기준을 정합니다."
      />

      <div className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-20 lg:py-24">
        <PolicySection number="1" title="목적">
          <p>
            재활의정석 일정 조회는 승인된 Google Calendar 일정을 읽기 전용으로
            조회하고, 센터 내부 운영에 필요한 일정 건수와 시간대 흐름을 정리하는
            앱입니다.
          </p>
        </PolicySection>

        <PolicySection number="2" title="이용 대상">
          <p>
            앱은 {site.name}의 승인을 받은 운영자를 대상으로 합니다. 승인받지 않은
            사용자가 타인의 Google 계정이나 캘린더를 연결해서는 안 됩니다.
          </p>
        </PolicySection>

        <PolicySection number="3" title="Google Calendar 권한">
          <p>
            앱은 Google OAuth를 통해 Calendar 읽기 전용 권한만 요청합니다. 사용자가
            동의한 기존 공유 권한 범위 안에서 캘린더 목록과 일정을 조회하며, 일정
            생성·수정·삭제, 초대 발송, 공유 또는 공개 설정 변경을 하지 않습니다.
          </p>
          <p>
            사용자는 Google 계정의 연결된 앱 관리 화면에서 언제든 권한을 철회할 수
            있습니다. 권한을 철회하면 앱의 이후 일정 조회가 중단됩니다.
          </p>
        </PolicySection>

        <PolicySection number="4" title="허용되는 사용">
          <p>
            앱에서 생성한 집계는 센터의 일정 현황 확인, 운영 계획 수립, 내부 보고와
            운영 분석에만 사용할 수 있습니다. 담당자별 일정 건수와 시간대 분포 등의
            집계치는 개인정보처리방침에 정한 범위에서 Claude(Anthropic)와
            Codex·ChatGPT(OpenAI)를 이용한 내부 분석에 사용할 수 있습니다. 일정
            원문이나 고객을 식별할 수 있는 내용을 광고, 판매, 외부 고객 명단 작성에
            사용할 수 없습니다.
          </p>
        </PolicySection>

        <PolicySection number="5" title="집계 정보의 한계">
          <p>
            캘린더의 지난 일정은 예정되어 있던 일정을 뜻하며 실제 세션 완료를
            보증하지 않습니다. 수업·개인 일정의 구분 기준이나 근무시간이 확정되지
            않은 경우 앱은 이를 추정하지 않으며, 일정 없는 시간을 예약 가능
            시간으로 표시하지 않습니다.
          </p>
          <p>
            네트워크, Google API, 캘린더 입력 상태에 따라 집계가 늦어지거나 일부
            정보가 누락될 수 있으므로 중요한 운영 결정 전에는 원본 캘린더를 함께
            확인해야 합니다.
          </p>
        </PolicySection>

        <PolicySection number="6" title="금지 행위">
          <ul className="grid gap-3 border-l-2 border-brand pl-5">
            <li>승인 없이 타인의 Google 계정 또는 캘린더에 접근하는 행위</li>
            <li>OAuth 자격 정보, 토큰, 비공개 캘린더 정보를 외부에 공개하는 행위</li>
            <li>앱을 이용해 일정 원문이나 개인 정보를 판매·광고에 이용하는 행위</li>
            <li>읽기 전용 제한이나 접근 통제를 우회하려는 행위</li>
          </ul>
        </PolicySection>

        <PolicySection number="7" title="이용 중단">
          <p>
            운영자는 보안상 위험, Google 권한 철회, 서비스 변경, 법령 또는 Google
            정책 준수를 위해 앱 운영을 일시 중단하거나 종료할 수 있습니다. 운영이
            종료되면 이후 캘린더 조회를 중단하고 연결 정보와 집계 데이터는
            개인정보처리방침에 따라 처리합니다.
          </p>
        </PolicySection>

        <PolicySection number="8" title="개인정보 보호">
          <p>
            Google 사용자 데이터의 접근·이용·저장·전달·삭제 기준은 앱 안내
            페이지에 게시된 개인정보처리방침에 따릅니다.
          </p>
        </PolicySection>

        <PolicySection number="9" title="약관 변경과 문의">
          <p>
            앱 기능이나 관련 정책이 변경되면 적용 전에 이 페이지를 갱신합니다.
            중요한 변경이 있는 경우 승인 사용자에게 필요한 안내와 재동의 절차를
            제공합니다.
          </p>
          <p>
            앱 지원 및 데이터 삭제 문의: {site.name} ·
            {" "}
            <a
              href="mailto:woghkf0000@gmail.com"
              className="font-medium text-charcoal underline decoration-line underline-offset-4 transition-colors hover:text-brand"
            >
              woghkf0000@gmail.com
            </a>
          </p>
        </PolicySection>

        <div className="mt-10 border-t border-line pt-8">
          <Link
            href="/calendar-app"
            className="font-sans text-sm font-semibold text-charcoal transition-colors hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            ← 앱 소개로 돌아가기
          </Link>
        </div>
      </div>
    </main>
  );
}
