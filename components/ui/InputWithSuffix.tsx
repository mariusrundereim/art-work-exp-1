import { forwardRef } from "react";
import { cn } from "@/lib/utils/cn";

type InputWithSuffixProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type"
> & {
  suffix: string;
};

const InputWithSuffix = forwardRef<HTMLInputElement, InputWithSuffixProps>(
  function InputWithSuffix({ suffix, className, ...props }, ref) {
    return (
      <div
        className={cn(
          "flex w-full overflow-hidden rounded-xl border border-slate-300 bg-white shadow-sm transition focus-within:border-slate-500 focus-within:ring-2 focus-within:ring-slate-200",
          className,
        )}
      >
        <input
          ref={ref}
          type="text"
          className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400"
          {...props}
        />
        <span className="flex shrink-0 items-center border-l border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-500 select-none">
          {suffix}
        </span>
      </div>
    );
  },
);

export default InputWithSuffix;
