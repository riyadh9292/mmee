"use client";

import type { Hook } from "../lib/types";
import { useHookFilter } from "../lib/hook-filter-context";
import HookCard from "./HookCard";

export default function HookGrid({ hooks }: { hooks: Hook[] }) {
  const { activeCategory } = useHookFilter();

  const filteredHooks =
    activeCategory === "All"
      ? hooks
      : hooks.filter((hook) => hook.category === activeCategory);

  if (filteredHooks.length === 0) {
    return (
      <div className="flex flex-1 items-center justify-center px-6 py-20 text-center text-zinc-500 dark:text-zinc-400">
        No hooks found in this category yet.
      </div>
    );
  }

  return (
    <div className="grid flex-1 grid-cols-2 gap-6 px-6 py-8 sm:px-10 md:grid-cols-3 lg:grid-cols-4">
      {filteredHooks.map((hook) => (
        <HookCard key={hook.id} hook={hook} />
      ))}
    </div>
  );
}
