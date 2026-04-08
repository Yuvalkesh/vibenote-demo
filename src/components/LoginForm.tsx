export function LoginForm() {
  return (
    <div className="w-full max-w-md bg-white rounded-2xl border border-gray-200 p-10 shadow-sm">
      <div className="flex items-center gap-2 mb-8">
        <span className="w-8 h-8 rounded-lg bg-vibe-600 flex items-center justify-center text-white font-bold">
          V
        </span>
        <span className="font-semibold text-gray-900 text-lg">Vibenote</span>
      </div>

      <h1 className="text-3xl font-bold text-gray-900 mb-2">
        Sign in to continue
      </h1>
      <p className="text-gray-600 mb-8">
        Your AI is waiting.
      </p>

      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Work email
          </label>
          <input
            type="email"
            placeholder="you@company.com"
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-vibe-500"
          />
        </div>

        <button
          type="button"
          className="w-full bg-vibe-600 text-white font-semibold py-2.5 rounded-lg hover:bg-vibe-900 transition"
        >
          Send me a magic link
        </button>
      </form>

      <p className="text-xs text-gray-400 mt-6 text-center">
        By signing in you trust Vibenote with the boring parts of your meetings.
      </p>
    </div>
  );
}
