import type { LucideIcon } from "lucide-react";

export type HeaderAction = {
  label: string;
  href?: string;
  icon: LucideIcon;
  onClick?: () => void;
};
