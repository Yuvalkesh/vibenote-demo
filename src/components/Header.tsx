import Link from "next/link";

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-vibe-600 flex items-center justify-center text-white font-bold">
            V
          </span>
          <span className="font-semibold text-gray-900 text-lg">Vibenote</span>
        </Link>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-vibe-50 border border-vibe-100">
          <span className="w-2 h-2 rounded-full bg-vibe-500 animate-pulse" />
          <span className="text-xs font-medium text-vibe-900">
            Vibenote is listening
          </span>
        </div>
      </div>
    </header>
  );
}
