import { cn } from "@/lib/utils/cn";

type ToggleProps = {
  value: boolean;
  onChange: (value: boolean) => void;
  labelA: string;
  labelB: string;
  className?: string;
};

export default function Toggle({
  value,
  onChange,
  labelA,
  labelB,
  className,
}: ToggleProps) {
  return (
    <div
      className={cn(
        "inline-flex rounded-xl border border-slate-200 bg-slate-50 p-0.5",
        className,
      )}
    >
      <button
        type="button"
        onClick={() => onChange(false)}
        className={cn(
          "rounded-[10px] px-3 py-1.5 text-xs font-semibold transition",
          !value
            ? "bg-white text-slate-900 shadow-sm"
            : "text-slate-500 hover:text-slate-700",
        )}
      >
        {labelA}
      </button>
      <button
        type="button"
        onClick={() => onChange(true)}
        className={cn(
          "rounded-[10px] px-3 py-1.5 text-xs font-semibold transition",
          value
            ? "bg-white text-slate-900 shadow-sm"
            : "text-slate-500 hover:text-slate-700",
        )}
      >
        {labelB}
      </button>
    </div>
  );
}
