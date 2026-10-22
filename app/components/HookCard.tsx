import type { Hook } from "../lib/types";

function StarIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      className="h-4 w-4 text-amber-500"
      aria-hidden="true"
    >
      <path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1 1 5.8L10 14.9l-5.21 2.62 1-5.8-4.21-4.1 5.82-.85L10 1.5z" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      className="h-3.5 w-3.5"
      aria-hidden="true"
    >
      <path d="M7 5h8v8M15 5L5 15" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function HookCard({ hook }: { hook: Hook }) {
  return (
    <article className="flex h-[320px] flex-col justify-between rounded-xl border border-zinc-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-1 text-lg font-semibold text-zinc-950 dark:text-zinc-50">
            {hook.name}
          </h3>
          <span className="shrink-0 rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
            {hook.category}
          </span>
        </div>
        <p className="line-clamp-3 text-sm text-zinc-600 dark:text-zinc-400">
          {hook.shortDescription}
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between text-sm">
          <div className="flex min-w-0 items-center gap-2 text-zinc-700 dark:text-zinc-300">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-200 text-[10px] font-semibold text-zinc-600 dark:bg-zinc-700 dark:text-zinc-300">
              {hook.maintainer.charAt(0).toUpperCase()}
            </span>
            <span className="truncate">{hook.maintainer}</span>
          </div>
          <div className="flex shrink-0 items-center gap-1 text-zinc-500 dark:text-zinc-400">
            <StarIcon />
            <span>{hook.stars}</span>
          </div>
        </div>

        <a
          href={hook.repositoryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-lg border border-zinc-200 py-2 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          View on GitHub
          <ExternalLinkIcon />
        </a>
      </div>
    </article>
  );
}
