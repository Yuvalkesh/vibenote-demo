export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-12">
      <div className="max-w-5xl mx-auto px-6 py-6 flex items-center justify-between text-sm text-gray-500">
        <p>Vibenote — never forget a meeting again.</p>
        <p className="text-xs">
          A demo product for the free course{" "}
          <a
            href="https://workshop.uxwritinghub.com/free"
            className="text-vibe-600 hover:underline"
          >
            Free Technical Content Designer Course
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
