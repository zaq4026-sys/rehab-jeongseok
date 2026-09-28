import type { Metadata } from "next";
import Link from "next/link";
import {
  PolicySection,
  ScheduleViewerHero,
} from "@/components/apps/ScheduleViewerLayout";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "개인정보처리방침 — 재활의정석 일정 조회",
  description:
    "재활의정석 일정 조회 앱이 Google Calendar 데이터에 접근하고 이용·저장·전달·삭제하는 기준을 안내합니다.",
  alternates: { canonical: "/calendar-app/privacy" },
  openGraph: {
    title: "개인정보처리방침 — 재활의정석 일정 조회",
    description: "Google Calendar 읽기 전용 앱의 데이터 처리 기준",
    url: "/calendar-app/privacy",
  },
};

/** Google Calendar 사용자 데이터 처리 범위를 공개하는 앱 전용 개인정보처리방침입니다. */
export default function ScheduleViewerPrivacyPage() {
  return (
    <main className="bg-ivory">
      <ScheduleViewerHero
        eyebrow="PRIVACY POLICY · LAST UPDATED 2026.09.28"
        title="개인정보처리방침"
        description="재활의정석 일정 조회 앱은 Google Calendar 데이터 중 운영 집계에 필요한 최소 정보만 읽습니다. 아래 방침은 앱이 해당 정보에 접근하고 이용·저장·전달·삭제하는 방식을 설명합니다."
      />

      <div className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-20 lg:py-24">
        <PolicySection number="1" title="운영자와 적용 범위">
          <p>
            이 앱의 운영자는 {site.name}입니다. 방침은 센터의 승인된 운영자가
            Google OAuth를 통해 연결한 Google Calendar 데이터에 적용됩니다.
            일반 방문자를 대상으로 회원가입을 받거나 공개 캘린더 서비스를
            제공하지 않습니다.
          </p>
        </PolicySection>

        <PolicySection number="2" title="접근하는 Google 사용자 데이터">
          <p>
            앱은 <span className="font-en text-sm">Google Calendar API</span>의
            읽기 전용 범위
            <span className="font-en text-sm"> calendar.readonly</span>를
            사용합니다.
          </p>
          <ul className="grid gap-3 border-l-2 border-brand pl-5">
            <li>캘린더 식별자, 표시 이름, 시간대, 접근 권한</li>
            <li>일정 식별자, 제목, 시작·종료 시각, 하루 종일 일정 여부</li>
            <li>일정 상태, 공개 상태, 반복 일정 여부, 이벤트 유형</li>
          </ul>
          <p>
            일정 설명, 장소, 참석자, 이메일 주소, 연락처는 API 요청 항목에
            포함하지 않습니다. 앱은 일정 생성·수정·삭제, 초대 발송, 공유 설정
            변경을 수행하지 않습니다.
          </p>
        </PolicySection>

        <PolicySection number="3" title="이용 목적과 집계 방식">
          <p>
            조회한 정보는 센터의 일정 현황을 운영 집계로 정리하는 데만 사용합니다.
            현재 설정 기준으로 지난 4주, 이번 주, 다음 2주의 일정을 조회합니다.
            집계치에는 담당자별 수치가 포함될 수 있으므로 완전히 익명화된 정보로
            보지 않습니다.
          </p>
          <ul className="grid gap-3 border-l-2 border-brand pl-5">
            <li>담당자별 주간 일정 건수와 지난 일정·남은 일정 건수</li>
            <li>요일·시간대별 일정 분포와 하루 종일 일정 건수</li>
            <li>일정 길이 구간, 중복·취소·반복 일정 처리 건수</li>
            <li>수업·상담 등 운영 분류를 위한 제목 특징의 건수</li>
          </ul>
          <p>
            일정 제목은 중복 확인과 분류 계산을 위해 실행 중 메모리에서만
            사용합니다. 고객 이름이나 건강 관련 내용이 제목에 포함될 가능성을
            고려해 제목 원문을 집계 파일에 저장하지 않습니다.
          </p>
        </PolicySection>

        <PolicySection number="4" title="보관 위치와 보관 기간">
          <p>
            Google API에서 받은 일정 원문과 일정 제목은 파일로 저장하지 않으며,
            한 번의 동기화 처리가 끝나면 메모리에서 사라집니다.
          </p>
          <p>
            집계 결과와 동기화 상태는 운영자 PC의 로컬 프로젝트 폴더에
            최신 스냅샷 파일로 저장됩니다. 동기화는 현재 30분 간격으로 실행되며,
            다음 동기화 때 같은 파일을 최신 결과로 덮어씁니다. 집계 프로그램은
            이전 스냅샷을 별도 아카이브로 만들지 않습니다.
          </p>
          <p>
            OAuth 클라이언트 정보와 갱신 토큰은 운영자 Windows 계정의 로컬
            저장소에 DPAPI 방식으로 암호화해 보관합니다. 캘린더 식별자와 담당자
            연결 정보도 운영자 PC에만 보관합니다. 연결 정보는 Google Calendar
            연결을 유지하는 동안 사용합니다.
          </p>
        </PolicySection>

        <PolicySection number="5" title="Slack과 AI로 전달되는 범위">
          <p>
            비공개 Slack 운영 채널에는 담당자별 이번 주·다음 주 일정 건수,
            지난 일정과 남은 일정 건수, 집계 기준이 확정되지 않은 항목에 대한
            안내만 전달합니다. 일정 제목, 일정 식별자, 고객 이름, 일정별 시작·종료
            시각은 전달하지 않습니다.
          </p>
          <p>
            자동 캘린더 수집과 정기 상태 보고 과정은 AI를 호출하지 않습니다.
            센터가 내부 운영 분석을 별도로 실행하는 경우 담당자별 일정 건수와
            시간대 분포 등의 집계치를 Claude(Anthropic)와
            Codex·ChatGPT(OpenAI)에 전달할 수 있습니다. 이 집계치는 담당자와
            연결될 수 있으므로 완전히 익명화된 정보로 보지 않습니다. 고객 이름,
            일정 제목, 연락처, 캘린더 식별자와 OAuth 인증정보는 AI 제공자에게
            전달하지 않습니다.
          </p>
          <p>
            AI 제공자의 데이터 보관 기간과 서비스 개선 또는 모델 학습 이용 여부는
            각 제공자의 정책과 센터가 사용하는 계정·서비스 설정에 따라 달라질 수
            있습니다. 이 방침은 확인되지 않은 보관 기간이나 학습 미사용을 보장하지
            않습니다.
          </p>
          <p>
            Slack에 게시된 집계 메시지는 센터가 사용하는 워크스페이스의 실제 보관
            설정을 따르며, Google Calendar 연결 해제만으로 기존 메시지가 자동
            삭제되지 않습니다. 삭제 요청을 받으면 운영자가 관련 메시지의 삭제 가능
            범위를 확인해 처리하지만, 워크스페이스와 서비스 기능의 제한을 넘어서는
            보관 기간 변경이나 완전 삭제를 보장하지 않습니다.
          </p>
        </PolicySection>

        <PolicySection number="6" title="제3자 제공과 광고 이용">
          <p>
            Google 사용자 데이터를 판매하지 않으며, 맞춤형 광고·리타기팅·신용
            평가에 사용하지 않습니다. 법령상 의무가 있거나 보안 사고 대응에
            필요한 경우를 제외하고 일정 원문을 제3자에게 제공하지 않습니다.
            센터 운영 분석을 위해 제5조에 명시한 범위의 집계치를 Anthropic과
            OpenAI의 AI 서비스에 전달할 수 있습니다.
          </p>
          <p>
            Google API에서 받은 정보의 이용은
            {" "}
            <a
              href="https://developers.google.com/terms/api-services-user-data-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-charcoal underline decoration-line underline-offset-4 transition-colors hover:text-brand"
            >
              Google API Services User Data Policy
            </a>
            의 Limited Use 요건을 포함한 관련 정책을 준수합니다.
          </p>
        </PolicySection>

        <PolicySection number="7" title="보안 조치">
          <p>
            OAuth 자격 정보와 토큰은 프로젝트 밖의 운영자 전용 로컬 저장소에
            암호화해 보관합니다. 캘린더 접근은 허용된 Google Calendar API의 GET
            요청으로 제한하고, 토큰·캘린더 식별자·일정 제목을 화면·로그·Slack에
            출력하지 않습니다.
          </p>
        </PolicySection>

        <PolicySection number="8" title="권한 철회와 데이터 삭제">
          <p>
            Google 계정의 연결된 앱 관리 화면에서 앱 권한을 철회하면 이후 일정
            조회가 중단됩니다. 운영자가 앱의 연결 해제 절차를 수행하면 로컬에
            저장된 갱신 토큰을 삭제합니다.
          </p>
          <p>
            캘린더 식별자 연결 정보와 최신 집계 파일은 연결 해제만으로 자동 삭제되지
            않습니다. 삭제가 필요한 경우 앱 지원 이메일로 요청할 수 있으며,
            운영자가 본인과 대상 범위를 확인한 뒤 운영자 PC에서 해당 정보를
            수동으로 삭제합니다.
          </p>
          <p>
            Slack 집계 메시지도 자동 삭제되지 않습니다. 삭제 요청을 받으면 관련
            메시지의 삭제 가능 범위를 확인해 처리하며, 완전 삭제를 보장하지 않습니다.
          </p>
        </PolicySection>

        <PolicySection number="9" title="방침 변경과 문의">
          <p>
            접근 범위나 이용 목적이 달라지는 경우 이 방침을 먼저 갱신하고, 필요한
            경우 Google 사용자에게 다시 동의를 요청합니다.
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
