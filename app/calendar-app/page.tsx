import type { Metadata } from "next";
import Link from "next/link";
import { ScheduleViewerHero } from "@/components/apps/ScheduleViewerLayout";

export const metadata: Metadata = {
  title: "재활의정석 일정 조회 — Google Calendar 읽기 전용 앱",
  description:
    "Google Calendar 일정을 읽기 전용으로 조회해 센터 운영에 필요한 일정 건수와 시간대 흐름을 집계하는 재활의정석 내부 운영 앱입니다.",
  alternates: { canonical: "/calendar-app" },
  openGraph: {
    title: "재활의정석 일정 조회",
    description: "Google Calendar 읽기 전용 일정 집계 앱 안내",
    url: "/calendar-app",
  },
};

const appFlow = [
  {
    number: "01",
    title: "읽기 권한 승인",
    description:
      "센터 운영자가 Google OAuth 화면에서 Calendar 읽기 전용 권한을 직접 승인합니다.",
  },
  {
    number: "02",
    title: "일정 조회",
    description:
      "승인된 캘린더의 일정 제목과 시작·종료 시간, 상태, 반복 여부를 필요한 기간에만 조회합니다.",
  },
  {
    number: "03",
    title: "운영 집계",
    description:
      "일정 제목은 저장하지 않고 담당자별·주별 건수와 시간대 분포 등 운영 수치로만 집계합니다.",
  },
  {
    number: "04",
    title: "내부 운영 보고",
    description:
      "고객 이름이나 일정 제목을 제외한 집계 결과만 센터의 비공개 운영 보고에 사용합니다.",
  },
] as const;

const flowBorderClass = [
  "border-b border-line md:border-r lg:border-b-0",
  "border-b border-line lg:border-r lg:border-b-0",
  "border-b border-line md:border-b-0 md:border-r",
  "",
] as const;

/** Google OAuth 검토자와 승인 사용자를 위한 일정 조회 앱 소개 페이지입니다. */
export default function ScheduleViewerPage() {
  return (
    <main className="bg-ivory">
      <ScheduleViewerHero
        eyebrow="GOOGLE CALENDAR · READ ONLY"
        title="재활의정석 일정 조회"
        description="승인된 Google Calendar 일정 정보를 읽기 전용으로 조회해, 센터 운영에 필요한 일정 건수와 시간대 흐름을 집계하는 내부 운영 앱입니다. 일정의 생성·수정·삭제는 하지 않습니다."
      />

      <section aria-labelledby="app-purpose-heading" className="bg-white py-20 sm:py-24 lg:py-32">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div>
              <p className="mb-5 font-en text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                PURPOSE
              </p>
              <h2
                id="app-purpose-heading"
                className="break-keep font-serif text-4xl font-semibold leading-tight tracking-[-0.025em] text-charcoal sm:text-5xl"
              >
                일정 원문이 아니라
                <br />
                운영 흐름을 봅니다
              </h2>
            </div>

            <div className="space-y-6 break-keep font-sans text-base leading-8 text-muted sm:text-lg sm:leading-9">
              <p>
                이 앱은 재활의정석 전문운동센터의 승인된 운영자가 사용하는
                내부 도구입니다. 대표와 담당자의 공유 캘린더를 조회해 이번 주와
                다음 주의 일정 건수, 지난 일정과 남은 일정, 요일·시간대별 분포를
                확인합니다.
              </p>
              <p>
                일정 제목은 중복 확인과 집계 규칙 적용을 위해 실행 중 메모리에서만
                처리합니다. 파일, Slack 보고, AI 분석 결과에는 일정 제목이나 고객
                이름을 남기지 않습니다.
              </p>
              <p>
                자동 동기화 자체는 AI를 호출하지 않습니다. 별도의 센터 운영 분석에는
                고객 정보가 제외된 담당자별 일정 건수와 시간대 분포를 Claude 또는
                Codex·ChatGPT에 전달할 수 있습니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="app-flow-heading" className="bg-ivory py-20 sm:py-24 lg:py-32">
        <div className="mx-auto w-full max-w-6xl px-6">
          <p className="mb-5 font-en text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            HOW IT WORKS
          </p>
          <h2
            id="app-flow-heading"
            className="break-keep font-serif text-4xl font-semibold tracking-[-0.025em] text-charcoal sm:text-5xl"
          >
            조회부터 보고까지
          </h2>

          <div className="mt-14 grid border border-line bg-white md:grid-cols-2 lg:grid-cols-4">
            {appFlow.map((item, index) => (
              <article
                key={item.number}
                className={`p-8 lg:p-9 ${flowBorderClass[index]}`}
              >
                <p className="font-en text-xl font-semibold text-brand">{item.number}</p>
                <h3 className="mt-8 break-keep font-serif text-2xl font-semibold tracking-[-0.02em] text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-5 break-keep font-sans text-sm leading-7 text-muted">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="data-boundary-heading" className="bg-white py-20 sm:py-24 lg:py-32">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="mb-5 font-en text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                DATA BOUNDARY
              </p>
              <h2
                id="data-boundary-heading"
                className="break-keep font-serif text-4xl font-semibold tracking-[-0.025em] text-charcoal sm:text-5xl"
              >
                필요한 정보만 읽습니다
              </h2>
            </div>

            <dl className="grid gap-8">
              <div className="border-t border-line pt-6">
                <dt className="font-sans text-sm font-semibold text-charcoal">권한 범위</dt>
                <dd className="mt-3 break-keep font-sans text-base leading-8 text-muted">
                  Google Calendar 읽기 전용 권한
                  <span className="font-en text-sm"> (calendar.readonly)</span>만
                  요청합니다.
                </dd>
              </div>
              <div className="border-t border-line pt-6">
                <dt className="font-sans text-sm font-semibold text-charcoal">읽지 않는 정보</dt>
                <dd className="mt-3 break-keep font-sans text-base leading-8 text-muted">
                  일정 설명, 장소, 참석자, 이메일 주소, 연락처는 API 요청 항목에
                  포함하지 않습니다.
                </dd>
              </div>
              <div className="border-t border-line pt-6">
                <dt className="font-sans text-sm font-semibold text-charcoal">하지 않는 작업</dt>
                <dd className="mt-3 break-keep font-sans text-base leading-8 text-muted">
                  일정 생성·수정·삭제, 초대 발송, 공유 또는 공개 설정 변경을 하지
                  않습니다.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section aria-labelledby="policy-links-heading" className="border-t border-line bg-ivory py-20 sm:py-24">
        <div className="mx-auto w-full max-w-6xl px-6">
          <p className="mb-5 font-en text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            POLICIES
          </p>
          <h2
            id="policy-links-heading"
            className="break-keep font-serif text-4xl font-semibold tracking-[-0.025em] text-charcoal sm:text-5xl"
          >
            데이터 처리 기준을 확인하세요
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Link
              href="/calendar-app/privacy"
              className="group border border-line bg-white p-8 transition-all duration-300 ease-calm hover:border-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:p-10"
            >
              <p className="font-en text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">
                PRIVACY POLICY
              </p>
              <h3 className="mt-5 font-serif text-2xl font-semibold text-charcoal sm:text-3xl">
                개인정보처리방침
              </h3>
              <p className="mt-5 break-keep font-sans text-sm leading-7 text-muted">
                읽는 정보, 집계 방식, 보관과 삭제, Slack·AI 전달 범위를 공개합니다.
              </p>
              <span className="mt-8 inline-flex font-sans text-sm font-semibold text-charcoal transition-colors group-hover:text-brand">
                방침 보기 →
              </span>
            </Link>

            <Link
              href="/calendar-app/terms"
              className="group border border-line bg-white p-8 transition-all duration-300 ease-calm hover:border-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:p-10"
            >
              <p className="font-en text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">
                TERMS OF SERVICE
              </p>
              <h3 className="mt-5 font-serif text-2xl font-semibold text-charcoal sm:text-3xl">
                이용약관
              </h3>
              <p className="mt-5 break-keep font-sans text-sm leading-7 text-muted">
                앱의 목적, 사용 범위, 승인 철회와 운영 중단 기준을 안내합니다.
              </p>
              <span className="mt-8 inline-flex font-sans text-sm font-semibold text-charcoal transition-colors group-hover:text-brand">
                약관 보기 →
              </span>
            </Link>
          </div>

          <p className="mt-10 break-keep font-sans text-sm leading-7 text-muted">
            앱 지원 및 데이터 삭제 문의:{" "}
            <a
              href="mailto:woghkf0000@gmail.com"
              className="font-medium text-charcoal underline decoration-line underline-offset-4 transition-colors hover:text-brand"
            >
              woghkf0000@gmail.com
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
