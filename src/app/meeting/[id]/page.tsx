import Link from "next/link";
import { notFound } from "next/navigation";
import { meetings } from "@/data/meetings";
import { AISummaryCard } from "@/components/AISummaryCard";
import { AskAnything } from "@/components/AskAnything";

export default function MeetingPage({ params }: { params: { id: string } }) {
  const meeting = meetings.find((m) => m.id === params.id);

  if (!meeting) {
    notFound();
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <Link
        href="/"
        className="text-sm text-gray-500 hover:text-gray-700 mb-6 inline-block"
      >
        ← Back to your meetings
      </Link>

      <div className="mb-6">
        <span className="text-xs uppercase tracking-wide text-vibe-600 font-semibold">
          {meeting.tag}
        </span>
        <h1 className="text-3xl font-bold text-gray-900 mt-1 mb-1">
          {meeting.title}
        </h1>
        <p className="text-gray-500">
          {meeting.date} · {meeting.duration}
        </p>
      </div>

      <AISummaryCard summary={meeting.summary} />

      <AskAnything />
    </div>
  );
}
