import { HTMLAttributes, forwardRef } from "react";
import { cn } from "./Button"; // Reuse the cn utility

const Card = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-2xl border border-gray-800 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(182,255,0,0.1)]",
          className
        )}
        {...props}
      />
    );
  }
);

Card.displayName = "Card";

export { Card };
