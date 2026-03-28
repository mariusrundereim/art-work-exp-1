import { forwardRef } from "react";
import { cn } from "@/lib/utils/cn";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  fullWidth?: boolean;
  variant?: "solid" | "outline" | "danger" | "ghost";
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    className,
    fullWidth = false,
    variant = "solid",
    type = "button",
    ...props
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        "inline-flex min-h-11 items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 disabled:cursor-not-allowed disabled:opacity-60",
        variant === "solid" && "bg-slate-900 text-white hover:bg-slate-700",
        variant === "outline" &&
          "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50",
        variant === "danger" &&
          "bg-rose-600 text-white hover:bg-rose-700",
        variant === "ghost" &&
          "text-slate-700 hover:bg-slate-100",
        fullWidth && "w-full",
        className,
      )}
      {...props}
    />
  );
});

export default Button;
