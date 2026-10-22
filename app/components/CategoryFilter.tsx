"use client";

import { HOOK_CATEGORIES } from "../lib/types";
import { useHookFilter } from "../lib/hook-filter-context";

const FILTERS = ["All", ...HOOK_CATEGORIES];

export default function CategoryFilter() {
  const { activeCategory, setActiveCategory } = useHookFilter();

  return (
    <div className="sticky top-0 z-10 flex justify-start gap-2 overflow-x-auto bg-background/80 px-6 py-4 backdrop-blur sm:justify-center sm:px-10">
      {FILTERS.map((filter) => {
        const isActive = filter === activeCategory;
        return (
          <button
            key={filter}
            type="button"
            onClick={() => setActiveCategory(filter)}
            aria-pressed={isActive}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              isActive
                ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
            }`}
          >
            {filter}
          </button>
        );
      })}
    </div>
  );
}
