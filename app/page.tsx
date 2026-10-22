import type { Hook } from "./lib/types";
import hooksData from "../public/hooks.json";
import { HookFilterProvider } from "./lib/hook-filter-context";
import Header from "./components/Header";
import CategoryFilter from "./components/CategoryFilter";
import HookGrid from "./components/HookGrid";
import Footer from "./components/Footer";

const hooks = hooksData as Hook[];

export default function Home() {
  return (
    <HookFilterProvider>
      <div className="flex flex-1 flex-col bg-zinc-50 dark:bg-black">
        <Header />
        <CategoryFilter />
        <HookGrid hooks={hooks} />
        <Footer />
      </div>
    </HookFilterProvider>
  );
}
