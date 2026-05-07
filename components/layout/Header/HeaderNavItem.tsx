// HeaderNavItem.tsx
import Link from "next/link";
import { cn } from "@/lib/utils/cn";
import Button from "@/components/ui/Button";
import type { HeaderAction } from "./types";

type HeaderNavItemProps = {
  action: HeaderAction;
  mobile?: boolean;
  onAction?: () => void;
};

export default function HeaderNavItem({
  action,
  mobile,
  onAction,
}: HeaderNavItemProps) {
  const Icon = action.icon;
  const iconEl = <Icon className="size-4" aria-hidden="true" />;

  if (action.href) {
    return (
      <Link
        href={action.href}
        onClick={onAction}
        className={cn(
          "inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold",
          "text-slate-700 transition hover:bg-slate-100 hover:text-slate-950",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400",
          mobile && "w-full justify-start px-4 py-3 text-base",
        )}
      >
        {iconEl}
        <span>{action.label}</span>
      </Link>
    );
  }

  return (
    <Button
      onClick={() => {
        onAction?.();
        action.onClick?.();
      }}
      fullWidth={mobile}
      className={cn(
        "gap-2 rounded-md bg-slate-950 px-3 py-2 text-sm text-white hover:bg-slate-800",
        mobile && "justify-start px-4 py-3 text-base",
      )}
    >
      {iconEl}
      <span>{action.label}</span>
    </Button>
  );
}
