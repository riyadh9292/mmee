export type HookCategory =
  | "Automation"
  | "Integration"
  | "Workflow"
  | "Analysis"
  | "Productivity";

export const HOOK_CATEGORIES: HookCategory[] = [
  "Automation",
  "Integration",
  "Workflow",
  "Analysis",
  "Productivity",
];

export interface Hook {
  id: string;
  name?: string;
  category: HookCategory;
  shortDescription: string;
  longDescription?: string;
  maintainer: string;
  maintainerAvatar?: string;
  repositoryUrl: string;
  repositoryName: string;
  stars: number;
  language?: string;
  createdAt: string;
  updatedAt: string;
}
