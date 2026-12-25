import { ReactNode } from "react";
import { Compass } from "lucide-react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}

const EmptyState = ({ title, description, action, className }: EmptyStateProps) => (
  <div
    className={cn(
      "rounded-2xl border border-border bg-card/70 px-6 py-12 text-center max-w-lg mx-auto",
      className
    )}
  >
    <div className="w-11 h-11 rounded-full bg-muted text-primary flex items-center justify-center mx-auto mb-4">
      <Compass className="w-5 h-5" aria-hidden="true" />
    </div>
    <h3 className="font-display text-2xl font-semibold text-foreground mb-2">{title}</h3>
    <p className="text-sm text-muted-foreground leading-relaxed mb-6">{description}</p>
    {action}
  </div>
);

export default EmptyState;
