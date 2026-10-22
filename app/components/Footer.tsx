export default function Footer() {
  return (
    <footer className="flex flex-col items-center gap-2 border-t border-zinc-200 px-6 py-8 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
      <p>HookHub © 2026-27</p>
      <a
        href="https://github.com/search?q=topic%3Aclaude-code-hook&type=repositories"
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-zinc-700 underline-offset-4 hover:underline dark:text-zinc-300"
      >
        Browse hooks on GitHub →
      </a>
    </footer>
  );
}
