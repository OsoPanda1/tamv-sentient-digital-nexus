import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// --- Loader Spinner for Loading state ---
const Spinner = () => (
  <svg className="animate-spin mr-2 size-5 text-secondary" viewBox="0 0 64 64">
    <circle className="opacity-25" cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="8" />
    <circle className="opacity-90" cx="32" cy="32" r="28" fill="none" stroke="#48fff2" strokeWidth="8" strokeDasharray="56" />
  </svg>
);

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-base font-semibold ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-45 active:scale-95 select-none",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-md hover:bg-primary/80",
        destructive: "bg-red-600 text-white hover:bg-red-700 shadow-lg",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-md hover:bg-secondary/90",
        ghost: "bg-transparent hover:bg-accent/20 hover:text-accent-foreground",
        link: "text-primary underline underline-offset-4 hover:opacity-80 shadow-none",
        hero: "bg-gradient-to-tr from-quantum via-crystal-glow to-purple-700 text-white font-bold shadow-[0_0_24px_#b6f7ff80] hover:opacity-90 active:scale-99 glow-quantum",
        quantum: "bg-quantum/70 text-quantum-foreground border-2 border-quantum/50 shadow-quantum hover:bg-quantum/80 hover:shadow-lg",
        neural: "backdrop-blur-md bg-gradient-to-br from-black/25 to-quantum/40 border border-primary/40 text-cyan-200 glow-quantum hover:glow-crystal transition-all",
        glass: "glass-effect bg-white/10 backdrop-blur-lg border border-crystal-glow text-white font-bold shadow-xl hover:bg-white/20",
        pulse: "bg-gradient-to-r from-crystal-glow via-quantum to-primary animate-pulse text-cyan-100 border border-quantum/20 shadow-lg",
      },
      size: {
        default: "h-11 px-7 py-3 text-base",
        sm: "h-9 px-3 rounded-lg text-sm",
        lg: "h-14 px-10 rounded-2xl text-lg",
        icon: "h-11 w-11 p-0",
        full: "w-full h-11 px-7 py-3 rounded-xl text-base",
      },
      rounded: {
        default: "",
        xl: "rounded-full",
        md: "rounded-xl",
        none: "rounded-none"
      },
      loading: {
        true: "",
        false: "",
      }
    },
    // Default look
    defaultVariants: {
      variant: "default",
      size: "default",
      rounded: "md",
      loading: false
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  loading?: boolean;
  "aria-label"?: string;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      rounded,
      iconLeft,
      iconRight,
      loading = false,
      children,
      asChild = false,
      disabled,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(
          buttonVariants({ variant, size, rounded, loading: loading ? "true" : "false", className }),
          loading && "relative"
        )}
        ref={ref}
        disabled={disabled || loading}
        aria-busy={loading ? "true" : undefined}
        aria-label={props["aria-label"] || (typeof children === "string" ? children : undefined)}
        {...props}
      >
        {loading && <Spinner />}
        {iconLeft}
        <span className={loading ? "invisible" : ""}>{children}</span>
        {iconRight}
        {/* Ripple effect */}
        {/* ... puedes agregar aquí el div de ripple/focus ring avanzado si lo deseas */}
      </Comp>
    );
  }
);
Button.displayName = "Button";

// --- EXAMPLE OF USE ---
// <Button variant="hero" size="lg" rounded="xl" iconLeft={<IconLightning />} loading={isLoading}>Acceder a TAMV XR</Button>

export { Button, buttonVariants };
