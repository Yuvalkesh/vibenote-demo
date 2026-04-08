export function EmptyState() {
  return (
    <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-12 text-center">
      <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-vibe-50 flex items-center justify-center">
        <span className="w-3 h-3 rounded-full bg-vibe-500 animate-pulse" />
      </div>
      <h2 className="text-xl font-semibold text-gray-900 mb-2">
        No meetings yet. Vibenote will be ready when you are.
      </h2>
      <p className="text-gray-500">
        Connect a calendar to get started.
      </p>
    </div>
  );
}
