import { X } from "lucide-react";
import { cn } from "@/lib/utils/cn";

type FilterChipProps = {
  label: string;
  onRemove: () => void;
  className?: string;
};

export default function FilterChip({
  label,
  onRemove,
  className,
}: FilterChipProps) {
  return (
    <button
      type="button"
      onClick={onRemove}
      aria-label={`Remove ${label} filter`}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-50",
        className,
      )}
    >
      {label}
      <X className="h-3.5 w-3.5 text-slate-400" />
    </button>
  );
}
