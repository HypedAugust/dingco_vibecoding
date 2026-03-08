import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "딩코딩코 | 홈",
  description: "딩코딩코의 바이브코딩을 소개하는 랜딩 페이지입니다.",
};

function Feature({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/15 dark:bg-zinc-950">
      <h3 className="text-base font-semibold text-black dark:text-zinc-50">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
        {description}
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 dark:bg-black dark:text-zinc-50">
      <div className="mx-auto w-full max-w-6xl px-6 py-10 sm:py-14">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-block size-2 rounded-full bg-black dark:bg-white" />
            <span className="text-sm font-semibold">딩코딩코</span>
          </div>
          <nav className="flex items-center gap-2">
            <Link
              href="/vibe-coding"
              className="rounded-full px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-black/5 dark:text-zinc-200 dark:hover:bg-white/10"
            >
              바이브코딩 소개
            </Link>
            <a
              href="mailto:hello@dingco.dev"
              className="rounded-full bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
            >
              문의하기 (예시)
            </a>
          </nav>
        </header>

        <main className="mt-14 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold tracking-wide text-zinc-600 dark:text-zinc-400">
              DINGCO VIBE CODING
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-black dark:text-zinc-50 sm:text-5xl">
              아이디어를 빠르게 검증하고,
              <br />
              끝까지 “배포”하는 개발 습관.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              딩코딩코의 바이브코딩은 AI를 잘 쓰는 법을 넘어,{" "}
              <strong className="font-semibold text-black dark:text-zinc-50">
                문제정의 → MVP → 반복 개선 → 포트폴리오화
              </strong>
              까지 이어지는 실전 개발 흐름을 제공합니다.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/vibe-coding"
                className="inline-flex h-12 items-center justify-center rounded-full bg-black px-6 text-sm font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
              >
                바이브코딩 소개 보기
              </Link>
              <a
                href="mailto:hello@dingco.dev"
                className="inline-flex h-12 items-center justify-center rounded-full border border-black/10 bg-white px-6 text-sm font-semibold text-black hover:bg-black/5 dark:border-white/15 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-white/10"
              >
                지금 문의하기 (예시)
              </a>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/15 dark:bg-zinc-950">
              <h2 className="text-base font-semibold text-black dark:text-zinc-50">
                3분 요약
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                <li>- 목표: 작동하는 결과물을 빠르게 만들고 배포까지 완주</li>
                <li>- 방식: 작은 MVP를 반복해서 개선하는 실전 중심</li>
                <li>- 결과: 설명 가능한 코드 + 포트폴리오 문서</li>
              </ul>
              <div className="mt-6 rounded-2xl bg-zinc-50 p-4 dark:bg-black">
                <p className="text-sm leading-6 text-zinc-700 dark:text-zinc-300">
                  자세한 내용은{" "}
                  <Link
                    href="/vibe-coding"
                    className="font-semibold text-black underline underline-offset-4 dark:text-zinc-50"
                  >
                    바이브코딩 소개 페이지
                  </Link>
                  에 정리해두었습니다.
                </p>
              </div>
            </div>
          </aside>
        </main>

        <section className="mt-16 grid gap-4 md:grid-cols-3">
          <Feature
            title="작게 시작"
            description="거대한 계획 대신, 지금 만들 수 있는 최소 기능부터 시작합니다."
          />
          <Feature
            title="빠르게 확인"
            description="완벽을 미루고, 먼저 동작하게 만든 다음 개선합니다."
          />
          <Feature
            title="끝까지 완주"
            description="로딩/에러/빈 상태까지 챙겨 ‘배포 가능한 상태’로 마무리합니다."
          />
        </section>

        <footer className="mt-12 pb-10 text-center text-xs text-zinc-500 dark:text-zinc-500">
          © {new Date().getFullYear()} 딩코딩코. All rights reserved.
        </footer>
      </div>
    </div>
  );
}
