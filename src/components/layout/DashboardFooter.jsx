import { ArrowUp, Download, Feather, ShieldCheck } from 'lucide-react';

export default function DashboardFooter({ totalBooks, totalPagesRead, onExportJson }) {
  return (
    <footer className="mt-12 border-t border-[#E6DCCB] bg-[#FFFDF9]/90">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-[#6B5B50] sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-center sm:text-left">
          <Feather className="h-4 w-4 shrink-0 text-[#C59B27]" />
          <span>
            <strong className="font-display text-[#1E3A2F]">The Traveler&apos;s Reading Ledger</strong>{' '}
            • Local-First Reading Tracker • Export JSON anytime to back up your progress
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="inline-flex items-center gap-1 rounded-full border border-[#E6DCCB] bg-[#FAF6F0] px-2.5 py-1 text-[11px] font-medium text-[#5C4D43]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#2E6F40]" />
            <span>
              {totalBooks} Books • {totalPagesRead.toLocaleString()} Pages Read
            </span>
          </span>

          <button
            onClick={onExportJson}
            className="inline-flex items-center gap-1 rounded-lg border border-[#E6DCCB] bg-[#FAF6F0] px-2.5 py-1 font-semibold text-[#1E3A2F] transition hover:border-[#C59B27]"
          >
            <Download className="h-3 w-3" />
            <span>Backup JSON</span>
          </button>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1 rounded-lg border border-[#E6DCCB] bg-[#FAF6F0] px-2.5 py-1 font-semibold text-[#5C4D43] transition hover:border-[#C59B27] hover:text-[#1E3A2F]"
          >
            <ArrowUp className="h-3 w-3" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}