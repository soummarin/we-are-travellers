import { cva } from "class-variance-authority";

export const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-border bg-muted text-foreground",
        outline: "border-border bg-transparent text-muted-foreground",
        scrim: "border-white/20 bg-ocean-scrim/80 text-ocean-on-scrim-accent backdrop-blur-sm",
      },
    },
    defaultVariants: {
      variant: "secondary",
    },
  }
);
