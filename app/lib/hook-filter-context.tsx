"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type HookFilterContextValue = {
  activeCategory: string;
  setActiveCategory: (category: string) => void;
};

const HookFilterContext = createContext<HookFilterContextValue | null>(null);

export function HookFilterProvider({ children }: { children: ReactNode }) {
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <HookFilterContext.Provider value={{ activeCategory, setActiveCategory }}>
      {children}
    </HookFilterContext.Provider>
  );
}

export function useHookFilter() {
  const context = useContext(HookFilterContext);
  if (!context) {
    throw new Error("useHookFilter must be used within a HookFilterProvider");
  }
  return context;
}
