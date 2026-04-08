interface AISummaryCardProps {
  summary: string;
}

export function AISummaryCard({ summary }: AISummaryCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-vibe-100 p-6 mb-6">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs uppercase tracking-wide font-semibold text-vibe-600">
          AI Summary
        </span>
        <span className="text-xs text-gray-400">
          Generating summary…
        </span>
      </div>

      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        Here&apos;s what your meeting was about.
      </h3>

      <p className="text-gray-700 leading-relaxed">{summary}</p>
    </div>
  );
}
