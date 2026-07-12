import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]",
          variant === "primary" && "bg-indigo-600 text-white hover:bg-indigo-700 hover:-translate-y-0.5 focus:ring-indigo-500 shadow-sm",
          variant === "secondary" && "bg-slate-100 text-slate-900 hover:bg-slate-200 hover:-translate-y-0.5 focus:ring-slate-500",
          variant === "outline" && "border border-slate-200 bg-transparent text-slate-900 hover:bg-slate-50 hover:-translate-y-0.5 focus:ring-slate-500",
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
