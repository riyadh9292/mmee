export default function Header() {
  return (
    <header className="flex flex-col items-center gap-3 px-6 py-16 text-center sm:py-20">
      <h1 className="text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl dark:text-zinc-50">
        Discover Claude Code Hooks
      </h1>
      <p className="max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
        Community-built extensions to enhance your workflow
      </p>
    </header>
  );
}
