import type { LucideIcon } from "lucide-react";
export type Category = [string, LucideIcon, string[]];
export type Degree = {
  title: string;
  school: string;
  status: "Pursuing" | "Completed";
};
