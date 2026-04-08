"use client";

export function AskAnything() {
  return (
    <div className="bg-vibe-50 rounded-2xl border border-vibe-100 p-5">
      <label className="block text-sm font-semibold text-vibe-900 mb-2">
        Ask your meeting anything
      </label>
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="What did we decide about the launch date?"
          className="flex-1 px-4 py-2.5 border border-vibe-100 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-vibe-500"
        />
        <button
          type="button"
          className="px-5 py-2.5 bg-vibe-600 text-white font-semibold rounded-lg hover:bg-vibe-900 transition"
        >
          Ask Vibenote
        </button>
      </div>
      <p className="text-xs text-vibe-900 mt-2 opacity-70">
        Vibenote answers from the meeting transcript only. Never makes things up.
      </p>
    </div>
  );
}
