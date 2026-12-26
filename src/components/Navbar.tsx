"use client";

import { useState } from "react";
import { profile } from "@/data/profile";

const navItems = [
  { label: "소개 · 약력", href: "#about" },
  { label: "연구 분야", href: "#research" },
  { label: "논문", href: "#publications" },
  { label: "강의", href: "#teaching" },
  { label: "소식", href: "#news" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5DDD0] bg-[#FAF7F2]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a
          href="#"
          className="group flex items-baseline gap-2.5 text-[#1C1917] transition-colors hover:text-[#7A2E26]"
        >
          <span className="font-serif text-lg font-bold tracking-tight">
            {profile.name} {profile.title}
          </span>
          <span className="hidden text-xs font-medium tracking-wider text-[#78716C] sm:inline">
            {profile.labName}
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="주 메뉴">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#57534E] transition-colors hover:text-[#7A2E26]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md border border-[#E5DDD0] px-3 py-1.5 text-xs font-medium text-[#1C1917] md:hidden"
          aria-expanded={open}
          aria-label="메뉴 열기"
        >
          {open ? "닫기" : "메뉴"}
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-[#E5DDD0] bg-[#FAF7F2] px-6 py-4 md:hidden"
          aria-label="모바일 메뉴"
        >
          <ul className="flex flex-col gap-3">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-1 text-sm font-medium text-[#57534E] hover:text-[#7A2E26]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
