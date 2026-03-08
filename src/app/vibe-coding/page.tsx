import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "바이브코딩 소개 | 딩코딩코",
  description:
    "딩코딩코의 바이브코딩을 한 페이지로 소개합니다. 무엇을 배우고, 어떤 방식으로, 어떤 결과물을 만드는지 확인해보세요.",
};

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-black/10 bg-white px-3 py-1 text-sm font-medium text-zinc-800 shadow-sm dark:border-white/15 dark:bg-zinc-950 dark:text-zinc-200">
      {children}
    </span>
  );
}

function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-semibold tracking-wide text-zinc-600 dark:text-zinc-400">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-black dark:text-zinc-50 sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-400">
        {description}
      </p>
    </div>
  );
}

function Card({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/15 dark:bg-zinc-950">
      <h3 className="text-lg font-semibold text-black dark:text-zinc-50">
        {title}
      </h3>
      {description ? (
        <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
          {description}
        </p>
      ) : null}
      {children ? <div className="mt-4">{children}</div> : null}
    </div>
  );
}

export default function VibeCodingPage() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 dark:bg-black dark:text-zinc-50">
      <div className="mx-auto w-full max-w-6xl px-6 py-10 sm:py-14">
        {/* Top nav */}
        <header className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-black hover:bg-black/5 dark:text-zinc-50 dark:hover:bg-white/10"
          >
            <span className="inline-block size-2 rounded-full bg-black dark:bg-white" />
            딩코딩코
          </Link>
          <nav className="flex items-center gap-2">
            <Link
              href="#curriculum"
              className="rounded-full px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-black/5 dark:text-zinc-200 dark:hover:bg-white/10"
            >
              커리큘럼
            </Link>
            <Link
              href="#faq"
              className="rounded-full px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-black/5 dark:text-zinc-200 dark:hover:bg-white/10"
            >
              FAQ
            </Link>
            <Link
              href="#apply"
              className="rounded-full bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
            >
              시작하기
            </Link>
          </nav>
        </header>

        {/* Hero */}
        <main className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap gap-2">
              <Badge>아이디어 → 프로덕트</Badge>
              <Badge>실전 중심</Badge>
              <Badge>AI 협업</Badge>
            </div>

            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-black dark:text-zinc-50 sm:text-5xl">
              딩코딩코의 <span className="underline underline-offset-8">바이브코딩</span>
              으로
              <br />
              “만드는 속도”를 바꿉니다.
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              바이브코딩은 단순히 코드를 빨리 치는 방식이 아니라,{" "}
              <strong className="font-semibold text-black dark:text-zinc-50">
                좋은 질문(문제정의) · 빠른 실험 · 반복 개선
              </strong>
              을 통해 결과물을 만들어내는 개발 습관입니다. 딩코딩코는 이 흐름을
              학습자에게 맞춘 구조로 제공합니다.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#apply"
                className="inline-flex h-12 items-center justify-center rounded-full bg-black px-6 text-sm font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
              >
                바이브코딩 시작하기
              </Link>
              <Link
                href="#curriculum"
                className="inline-flex h-12 items-center justify-center rounded-full border border-black/10 bg-white px-6 text-sm font-semibold text-black hover:bg-black/5 dark:border-white/15 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-white/10"
              >
                커리큘럼 살펴보기
              </Link>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <Card title="목표" description="작동하는 결과물(포트폴리오) 만들기" />
              <Card
                title="방식"
                description="AI + 사람의 사고를 결합한 반복 개발"
              />
              <Card
                title="산출물"
                description="기획서 · UI · 코드 · 배포까지 한 흐름으로"
              />
            </div>
          </div>

          {/* Right rail */}
          <aside className="lg:col-span-5">
            <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/15 dark:bg-zinc-950">
              <h2 className="text-lg font-semibold text-black dark:text-zinc-50">
                바이브코딩, 이렇게 진행돼요
              </h2>
              <ol className="mt-4 space-y-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                <li className="flex gap-3">
                  <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-black text-xs font-semibold text-white dark:bg-white dark:text-black">
                    1
                  </span>
                  <span>
                    <strong className="font-semibold text-black dark:text-zinc-50">
                      문제를 한 문장으로
                    </strong>{" "}
                    정의하고, 성공 기준을 세웁니다.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-black text-xs font-semibold text-white dark:bg-white dark:text-black">
                    2
                  </span>
                  <span>
                    <strong className="font-semibold text-black dark:text-zinc-50">
                      가장 작은 MVP
                    </strong>{" "}
                    를 빠르게 만들고 배포합니다.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-black text-xs font-semibold text-white dark:bg-white dark:text-black">
                    3
                  </span>
                  <span>
                    사용자 피드백/데이터로{" "}
                    <strong className="font-semibold text-black dark:text-zinc-50">
                      반복 개선
                    </strong>
                    합니다.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-black text-xs font-semibold text-white dark:bg-white dark:text-black">
                    4
                  </span>
                  <span>
                    마지막으로{" "}
                    <strong className="font-semibold text-black dark:text-zinc-50">
                      “설명 가능한 코드”
                    </strong>
                    로 정리해 포트폴리오화합니다.
                  </span>
                </li>
              </ol>

              <div className="mt-6 rounded-2xl bg-zinc-50 p-4 dark:bg-black">
                <p className="text-sm leading-6 text-zinc-700 dark:text-zinc-300">
                  핵심은 “대충 만들기”가 아니라{" "}
                  <strong className="font-semibold text-black dark:text-zinc-50">
                    빠르게 검증하고, 더 잘 만들기
                  </strong>
                  입니다.
                </p>
              </div>
            </div>
          </aside>
        </main>

        {/* What is vibe coding */}
        <section className="mt-20">
          <SectionTitle
            eyebrow="WHAT"
            title="바이브코딩이 뭔가요?"
            description="AI가 코드를 대신 써주는 시대에 중요한 건, 어떤 문제를 어떤 순서로 풀어낼지의 ‘리듬(바이브)’입니다."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <Card
              title="문제정의"
              description="기능 목록보다 ‘사용자가 겪는 불편’에 초점을 맞춥니다."
            />
            <Card
              title="빠른 실험"
              description="완벽보다 검증. 작은 단위로 만들고 바로 확인합니다."
            />
            <Card
              title="반복 개선"
              description="피드백/데이터를 근거로 다음 행동을 결정합니다."
            />
          </div>
        </section>

        {/* Curriculum */}
        <section id="curriculum" className="mt-20 scroll-mt-24">
          <SectionTitle
            eyebrow="CURRICULUM"
            title="딩코딩코 바이브코딩 커리큘럼(예시)"
            description="학습자의 수준과 목표에 맞게 조정되며, 각 단계는 ‘작동하는 산출물’로 끝납니다."
          />

          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            <Card
              title="1) 아이디어를 요구사항으로 바꾸기"
              description="한 문장 문제정의, 사용자 시나리오, 성공 기준(KPI) 작성"
            >
              <ul className="list-disc pl-5 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                <li>“누구의 어떤 문제를” 해결하는지 명확화</li>
                <li>기능 우선순위: Must / Should / Could</li>
                <li>AI에게 던질 프롬프트 템플릿 만들기</li>
              </ul>
            </Card>
            <Card
              title="2) UI/UX 스케치 → 컴포넌트"
              description="화면 흐름 설계, 컴포넌트 분해, 접근성/반응형 기본"
            >
              <ul className="list-disc pl-5 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                <li>가장 먼저 ‘사용자 여정’이 보이게 만들기</li>
                <li>컬러/타이포/그리드 최소 규칙 설정</li>
                <li>재사용 가능한 컴포넌트 단위로 쪼개기</li>
              </ul>
            </Card>
            <Card
              title="3) 기능 구현(MVP)"
              description="최소 기능을 끝까지 연결하고, 에러/로딩/빈 상태까지 완성"
            >
              <ul className="list-disc pl-5 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                <li>데이터 흐름(상태) 단순화</li>
                <li>에러 메시지는 ‘사용자 행동’으로 안내</li>
                <li>테스트는 핵심 경로만 먼저</li>
              </ul>
            </Card>
            <Card
              title="4) 배포 & 회고"
              description="배포, 간단한 지표 수집, 개선 리스트 작성"
            >
              <ul className="list-disc pl-5 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                <li>배포 환경/변수 관리 기본</li>
                <li>한 줄 회고: 무엇이 잘 됐고, 다음은 무엇인가</li>
                <li>포트폴리오 문서화(스크린샷/링크/설명)</li>
              </ul>
            </Card>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mt-20 scroll-mt-24">
          <SectionTitle
            eyebrow="FAQ"
            title="자주 묻는 질문"
            description="바이브코딩은 ‘치트키’가 아니라 ‘학습/개발 방식’입니다. 아래 질문들을 기준으로 학습 방향을 잡아보세요."
          />

          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            <Card
              title="Q. AI가 다 해주면 저는 뭐가 남나요?"
              description="남는 건 ‘문제정의’와 ‘검증 능력’입니다. 무엇을 만들지, 왜 그렇게 만들지, 실패했을 때 어떻게 고칠지 — 이게 실력입니다."
            />
            <Card
              title="Q. 초보도 가능한가요?"
              description="가능합니다. 대신 ‘작게 만들기’ 규칙을 지켜요. 큰 프로젝트가 아니라, 작은 MVP를 여러 번 완성하는 방식으로 진행합니다."
            />
            <Card
              title="Q. 바이브코딩 = 대충 코딩?"
              description="아니요. 빠르게 만들되, 사용자 경험(로딩/에러/빈 상태)과 유지보수(구조/네이밍/일관성)까지 챙기는 방식입니다."
            />
            <Card
              title="Q. 결과물은 어디에 쓰나요?"
              description="포트폴리오/서비스 MVP/사내 자동화 도구 등으로 바로 활용할 수 있게 ‘배포 가능한 형태’로 마무리합니다."
            />
          </div>
        </section>

        {/* CTA */}
        <section
          id="apply"
          className="mt-20 scroll-mt-24 rounded-3xl border border-black/10 bg-white p-8 shadow-sm dark:border-white/15 dark:bg-zinc-950 sm:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-semibold tracking-tight text-black dark:text-zinc-50 sm:text-3xl">
                지금, 딩코딩코 바이브코딩으로 시작해보세요.
              </h2>
              <p className="mt-3 text-base leading-7 text-zinc-600 dark:text-zinc-400">
                이 페이지는 소개용 샘플이며, 실제 사이트에서는 신청/문의/커리큘럼
                상세를 연결하면 됩니다. 원하시면 다음으로{" "}
                <strong className="font-semibold text-black dark:text-zinc-50">
                  신청 폼/문의 버튼/강의 목록/결제 흐름
                </strong>
                까지 이어서 구현해드릴게요.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link
                  href="/"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-black/10 bg-white px-6 text-sm font-semibold text-black hover:bg-black/5 dark:border-white/15 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-white/10"
                >
                  홈으로 돌아가기
                </Link>
                <a
                  href="mailto:hello@dingco.dev"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-black px-6 text-sm font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
                >
                  문의하기 (예시)
                </a>
              </div>
              <p className="mt-3 text-xs leading-5 text-zinc-500 dark:text-zinc-500">
                메일 주소는 예시입니다. 실제 운영 채널(카카오/구글폼/노션 등)로
                바꾸면 됩니다.
              </p>
            </div>
          </div>
        </section>

        <footer className="mt-12 pb-10 text-center text-xs text-zinc-500 dark:text-zinc-500">
          © {new Date().getFullYear()} 딩코딩코. All rights reserved.
        </footer>
      </div>
    </div>
  );
}

