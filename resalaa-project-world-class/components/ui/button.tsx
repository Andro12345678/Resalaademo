import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full text-sm font-black transition-all duration-300 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "premium-button px-7 py-4",
        glass: "premium-button premium-button-secondary px-7 py-4",
        ghost: "px-4 py-2 text-[color:var(--text-muted)] hover:bg-[color:var(--glass-soft)] hover:text-[color:var(--text-primary)]"
      },
      size: {
        default: "",
        icon: "h-11 w-11 p-0",
        lg: "px-9 py-5 text-base"
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "default"
    }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props}>
        {props.children}
        <span className="button-shimmer" />
      </Comp>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
