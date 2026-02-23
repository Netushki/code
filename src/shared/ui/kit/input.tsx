import * as React from "react";
import { cn } from "@/shared/lib/utils";

type InputProps = React.ComponentProps<"input">;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    const isControlled = "value" in props; // важно: именно наличие key, даже если value undefined
    const safeValue = isControlled
      ? ((props as InputProps).value ?? "")
      : undefined;

    return (
      <input
        ref={ref}
        type={type}
        className={cn(
          "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className,
        )}
        {...props}
        {...(isControlled ? { value: safeValue } : {})}
      />
    );
  },
);
Input.displayName = "Input";

export { Input };
