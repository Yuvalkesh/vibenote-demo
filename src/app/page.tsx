import Link from "next/link";
import { meetings } from "@/data/meetings";
import { EmptyState } from "@/components/EmptyState";

export default function DashboardPage() {
  const hasMeetings = meetings.length > 0;

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">
          Your meetings
        </h1>
        <p className="text-gray-600">
          Vibenote captured these for you while you focused on the conversation.
        </p>
      </div>

      {hasMeetings ? (
        <ul className="space-y-3">
          {meetings.map((meeting) => (
            <li key={meeting.id}>
              <Link
                href={`/meeting/${meeting.id}`}
                className="block bg-white rounded-lg border border-gray-200 p-5 hover:border-vibe-500 transition"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900 mb-1">
                      {meeting.title}
                    </h2>
                    <p className="text-sm text-gray-500">
                      {meeting.date} · {meeting.duration}
                    </p>
                  </div>
                  <span className="text-xs uppercase tracking-wide text-vibe-600 font-semibold mt-1">
                    {meeting.tag}
                  </span>
                </div>
                <p className="text-gray-700 mt-3 line-clamp-2">
                  {meeting.preview}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState />
      )}

      <div className="mt-10 text-center">
        <Link
          href="/login"
          className="text-sm text-gray-500 hover:text-gray-700 underline"
        >
          Sign in screen (for the course)
        </Link>
      </div>
    </div>
  );
}
