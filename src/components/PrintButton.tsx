"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex items-center gap-1.5 rounded-md border border-[#D8CEC0] bg-white px-4 py-2 text-xs font-medium text-[#44403C] transition-colors hover:border-[#7A2E26] hover:text-[#7A2E26]"
    >
      약력 인쇄 / PDF 저장
    </button>
  );
}
