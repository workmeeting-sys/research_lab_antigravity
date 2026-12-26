import { Navbar } from "@/components/Navbar";
import { PrintButton } from "@/components/PrintButton";
import { PublicationsSection } from "@/components/PublicationsSection";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1C1917]">
      <Navbar />

      <main className="mx-auto max-w-5xl px-6">
        {/* Hero Section */}
        <section className="py-16 md:py-24">
          <div className="grid gap-12 md:grid-cols-12 md:items-start">
            <div className="md:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#7A2E26]">
                {profile.affiliation} · {profile.labName}
              </p>

              <h1 className="mt-4 font-serif text-4xl font-bold leading-tight tracking-tight text-[#1C1917] sm:text-5xl">
                {profile.name} {profile.title}
                <span className="mt-2 block text-lg font-normal text-[#78716C] sm:text-xl">
                  {profile.englishName}
                </span>
              </h1>

              <p className="mt-6 font-serif text-xl leading-relaxed text-[#44403C]">
                {profile.tagline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center rounded-md bg-[#7A2E26] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#61231C]"
                >
                  이메일 문의
                </a>
                {profile.links.googleScholar && (
                  <a
                    href={profile.links.googleScholar}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-md border border-[#D8CEC0] bg-white px-4 py-2 text-xs font-medium text-[#44403C] transition-colors hover:border-[#7A2E26] hover:text-[#7A2E26]"
                  >
                    Google Scholar ↗
                  </a>
                )}
                {profile.links.orcid && (
                  <a
                    href={profile.links.orcid}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-md border border-[#D8CEC0] bg-white px-4 py-2 text-xs font-medium text-[#44403C] transition-colors hover:border-[#7A2E26] hover:text-[#7A2E26]"
                  >
                    ORCID ↗
                  </a>
                )}
                <PrintButton />
              </div>
            </div>

            {/* Editorial Info Card */}
            <aside className="rounded-lg border border-[#E5DDD0] bg-[#F3EDE2]/70 p-6 md:col-span-4">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#D8CEC0] bg-[#FAF7F2] font-serif text-xl font-bold text-[#7A2E26]">
                {profile.name.slice(0, 1)}
              </div>
              <h2 className="font-serif text-sm font-bold tracking-wide text-[#1C1917]">
                연구실 안내
              </h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="text-xs text-[#78716C]">소속</dt>
                  <dd className="mt-0.5 font-medium text-[#1C1917]">
                    {profile.affiliation}
                  </dd>
                </div>
                {profile.office && (
                  <div>
                    <dt className="text-xs text-[#78716C]">연구실</dt>
                    <dd className="mt-0.5 font-medium text-[#1C1917]">
                      {profile.office}
                    </dd>
                  </div>
                )}
                <div>
                  <dt className="text-xs text-[#78716C]">면담 시간 (Office Hours)</dt>
                  <dd className="mt-0.5 text-[#44403C]">{profile.officeHours}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#78716C]">이메일</dt>
                  <dd className="mt-0.5 font-mono text-xs text-[#7A2E26]">
                    {profile.email}
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        {/* About & CV Section */}
        <section id="about" className="scroll-mt-20 border-t border-[#E5DDD0] py-20">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#7A2E26]">
            About &amp; Curriculum Vitae
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#1C1917]">
            소개 및 약력
          </h2>

          <div className="mt-8 space-y-4 text-base leading-relaxed text-[#44403C]">
            {profile.intro.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-14 grid gap-12 md:grid-cols-2">
            {/* Education */}
            <div>
              <h3 className="border-b border-[#E5DDD0] pb-3 font-serif text-xl font-semibold text-[#1C1917]">
                학력 (Education)
              </h3>
              <ul className="mt-6 space-y-6">
                {profile.education.map((edu, idx) => (
                  <li key={idx} className="relative pl-4 border-l border-[#D8CEC0]">
                    {edu.period && (
                      <span className="font-mono text-xs text-[#7A2E26]">
                        {edu.period}
                      </span>
                    )}
                    <p className="mt-1 font-medium text-[#1C1917]">{edu.degree}</p>
                    {edu.institution && (
                      <p className="text-sm text-[#57534E]">{edu.institution}</p>
                    )}
                    {edu.note && (
                      <p className="mt-1 text-xs leading-relaxed text-[#78716C]">
                        {edu.note}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Career */}
            <div>
              <h3 className="border-b border-[#E5DDD0] pb-3 font-serif text-xl font-semibold text-[#1C1917]">
                주요 경력 및 학회 활동
              </h3>
              <ul className="mt-6 space-y-6">
                {profile.career.map((item, idx) => (
                  <li key={idx} className="relative pl-4 border-l border-[#D8CEC0]">
                    <span className="font-mono text-xs text-[#7A2E26]">
                      {item.period}
                    </span>
                    <p className="mt-1 font-medium text-[#1C1917]">{item.role}</p>
                    <p className="text-sm text-[#57534E]">{item.organization}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Research Areas Section */}
        <section id="research" className="scroll-mt-20 border-t border-[#E5DDD0] py-20">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#7A2E26]">
            Research Interests
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#1C1917]">
            연구 분야 및 프로젝트
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {profile.researchAreas.map((area) => (
              <article
                key={area.number}
                className="flex flex-col justify-between rounded-lg border border-[#E5DDD0] bg-white p-6 transition-shadow hover:shadow-sm"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[#7A2E26]">
                    AREA {area.number}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-bold text-[#1C1917]">
                    {area.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-[11px] text-[#78716C]">
                    {area.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#44403C]">
                    {area.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#F0EAE0] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {area.keywords.map((kw) => (
                      <span
                        key={kw}
                        className="rounded bg-[#F3EDE2] px-2 py-0.5 text-[11px] font-medium text-[#57534E]"
                      >
                        #{kw}
                      </span>
                    ))}
                  </div>
                  {area.activeProject && (
                    <p className="mt-3 text-xs text-[#7A2E26]">
                      진행 과제: {area.activeProject}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Publications Section */}
        <PublicationsSection publications={profile.publications} />

        {/* Teaching Section */}
        <section id="teaching" className="scroll-mt-20 border-t border-[#E5DDD0] py-20">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#7A2E26]">
            Teaching
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#1C1917]">
            강의 과목
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {profile.courses.map((course) => (
              <div
                key={course.code}
                className="rounded-lg border border-[#E5DDD0] bg-white p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#7A2E26]">
                    {course.code} · {course.level}
                  </span>
                  {course.semester && (
                    <span className="rounded-full bg-[#F3EDE2] px-2.5 py-0.5 text-xs text-[#57534E]">
                      {course.semester}
                    </span>
                  )}
                </div>
                <h3 className="mt-3 font-serif text-lg font-bold text-[#1C1917]">
                  {course.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                  {course.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* News & Announcements Section */}
        <section id="news" className="scroll-mt-20 border-t border-[#E5DDD0] py-20">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#7A2E26]">
            News &amp; Announcements
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#1C1917]">
            소식 및 공지
          </h2>

          <div className="mt-10 divide-y divide-[#E5DDD0] border-y border-[#E5DDD0]">
            {profile.news.map((item, idx) => (
              <article
                key={idx}
                className="flex flex-col gap-3 py-6 sm:flex-row sm:items-baseline sm:gap-8"
              >
                <div className="flex shrink-0 items-center gap-3 sm:w-44">
                  <time className="font-mono text-xs font-medium text-[#78716C]">
                    {item.date}
                  </time>
                  <span className="rounded bg-[#F3EDE2] px-2 py-0.5 text-[11px] font-medium text-[#7A2E26]">
                    {item.tag}
                  </span>
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#1C1917]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">
                    {item.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E5DDD0] bg-[#F3EDE2]/60 py-12">
        <div className="mx-auto flex max-w-5xl flex-col justify-between gap-6 px-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-serif text-base font-bold text-[#1C1917]">
              {profile.name} {profile.title} · {profile.labName}
            </p>
            <p className="mt-1 text-xs text-[#78716C]">
              {profile.affiliation}
              {profile.office ? ` (${profile.office})` : ""} · {profile.email}
            </p>
          </div>
          <p className="text-xs text-[#78716C]">
            © 2026 {profile.englishName}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
