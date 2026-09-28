import type { ReactNode } from "react";

type ScheduleViewerHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

type PolicySectionProps = {
  number: string;
  title: string;
  children: ReactNode;
};

/** 앱 소개와 정책 페이지의 제목·설명 계층을 동일하게 유지하는 Hero입니다. */
export function ScheduleViewerHero({
  eyebrow,
  title,
  description,
}: ScheduleViewerHeroProps) {
  return (
    <header className="border-b border-line bg-ivory py-20 sm:py-24 lg:py-32">
      <div className="mx-auto w-full max-w-6xl px-6">
        <p className="mb-6 font-en text-xs font-semibold uppercase tracking-[0.18em] text-brand">
          {eyebrow}
        </p>
        <h1 className="max-w-4xl break-keep font-serif text-4xl font-semibold leading-tight tracking-[-0.025em] text-charcoal sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-8 max-w-3xl break-keep font-sans text-base leading-8 text-muted sm:text-lg sm:leading-9">
          {description}
        </p>
      </div>
    </header>
  );
}

/** 정책 문서의 번호·제목·본문을 읽기 쉬운 단위로 나누는 공통 섹션입니다. */
export function PolicySection({ number, title, children }: PolicySectionProps) {
  return (
    <section aria-labelledby={`policy-section-${number}`} className="border-t border-line py-10 first:border-t-0 first:pt-0 sm:py-12">
      <div className="grid gap-5 md:grid-cols-[6rem_1fr] md:gap-10">
        <p className="font-en text-xs font-semibold tracking-[0.18em] text-brand">
          {number.padStart(2, "0")}
        </p>
        <div>
          <h2
            id={`policy-section-${number}`}
            className="break-keep font-serif text-2xl font-semibold tracking-[-0.02em] text-charcoal sm:text-3xl"
          >
            {title}
          </h2>
          <div className="mt-6 space-y-5 break-keep font-sans text-[15px] leading-8 text-muted sm:text-base">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
