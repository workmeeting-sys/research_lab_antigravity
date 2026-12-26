"use client";

import { useMemo, useState } from "react";
import type { Publication, PublicationCategory } from "@/data/profile";

interface PublicationsSectionProps {
  publications: Publication[];
}

const categories: ("전체" | PublicationCategory)[] = [
  "전체",
  "SSCI/SCI",
  "KCI",
  "Working Paper",
];

export function PublicationsSection({ publications }: PublicationsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "전체" | PublicationCategory
  >("전체");
  const [query, setQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publications
      .filter((pub) => {
        if (selectedCategory !== "전체" && pub.category !== selectedCategory) {
          return false;
        }
        if (!q) return true;
        return (
          pub.title.toLowerCase().includes(q) ||
          pub.authors.toLowerCase().includes(q) ||
          pub.journal.toLowerCase().includes(q) ||
          String(pub.year).includes(q)
        );
      })
      .sort((a, b) => b.year - a.year);
  }, [publications, selectedCategory, query]);

  const handleCopyCitation = async (pub: Publication) => {
    const citation = `${pub.authors} (${pub.year}). ${pub.title}. ${pub.journal}${pub.volumeInfo ? `, ${pub.volumeInfo}` : ""}.`;
    try {
      await navigator.clipboard.writeText(citation);
      setCopiedId(pub.id);
      setTimeout(() => setCopiedId((prev) => (prev === pub.id ? null : prev)), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="publications" className="scroll-mt-20 border-t border-[#E5DDD0] py-20">
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#7A2E26]">
            Publications
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#1C1917]">
            논문 및 학술 연구
          </h2>
        </div>

        <div className="w-full md:w-72">
          <label htmlFor="pub-search" className="sr-only">
            논문 검색
          </label>
          <input
            id="pub-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="제목, 저자, 학술지, 연도 검색..."
            className="w-full rounded-md border border-[#D8CEC0] bg-white px-3.5 py-2 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#7A2E26] focus:outline-none"
          />
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="논문 분류">
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          const count =
            cat === "전체"
              ? publications.length
              : publications.filter((p) => p.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? "bg-[#7A2E26] text-white"
                  : "border border-[#E5DDD0] bg-white text-[#57534E] hover:border-[#7A2E26]/40 hover:text-[#1C1917]"
              }`}
            >
              {cat} <span className="ml-1 opacity-75">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Publications List */}
      {filtered.length === 0 ? (
        <div className="rounded-lg border border-dashed border-[#D8CEC0] bg-[#F3EDE2]/40 p-10 text-center text-sm text-[#78716C]">
          검색 조건에 해당하는 논문이 없습니다.
        </div>
      ) : (
        <div className="divide-y divide-[#E5DDD0] border-y border-[#E5DDD0]">
          {filtered.map((pub) => {
            const isExpanded = expandedId === pub.id;
            return (
              <article key={pub.id} className="py-6 transition-colors">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-6">
                  <div className="flex shrink-0 items-center gap-2.5 sm:w-36">
                    <span className="font-mono text-sm font-semibold text-[#1C1917]">
                      {pub.year}
                    </span>
                    <span
                      className={`rounded px-2 py-0.5 font-mono text-[11px] font-medium ${
                        pub.category === "SSCI/SCI"
                          ? "bg-[#7A2E26]/10 text-[#7A2E26]"
                          : pub.category === "KCI"
                            ? "bg-[#E7E0D3] text-[#44403C]"
                            : "border border-[#D8CEC0] text-[#78716C]"
                      }`}
                    >
                      {pub.category}
                    </span>
                  </div>

                  <div className="flex-1">
                    <h3 className="font-serif text-lg font-semibold leading-snug text-[#1C1917]">
                      {pub.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#57534E]">{pub.authors}</p>
                    <p className="mt-1 text-sm text-[#78716C]">
                      <span className="font-medium italic text-[#44403C]">
                        {pub.journal}
                      </span>
                      {pub.volumeInfo ? `, ${pub.volumeInfo}` : ""}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId(isExpanded ? null : pub.id)
                        }
                        className="font-medium text-[#7A2E26] hover:underline"
                      >
                        {isExpanded ? "초록 접기 ▲" : "초록 보기 ▼"}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopyCitation(pub)}
                        className="font-medium text-[#57534E] hover:text-[#1C1917] hover:underline"
                      >
                        {copiedId === pub.id ? "인용 복사됨 ✓" : "인용 복사"}
                      </button>

                      {pub.doi && (
                        <a
                          href={pub.doi}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono font-medium text-[#57534E] hover:text-[#7A2E26] hover:underline"
                        >
                          DOI ↗
                        </a>
                      )}
                    </div>

                    {isExpanded && (
                      <div className="mt-4 rounded-md border border-[#E5DDD0] bg-[#F3EDE2]/60 p-4 text-sm leading-relaxed text-[#44403C]">
                        {pub.abstract}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
