interface LoadingIndicatorProps {
  label?: string;
}

const LoadingIndicator = ({ label = "Loading journal page" }: LoadingIndicatorProps) => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 px-4 bg-background text-foreground">
    <progress aria-label={label} className="loading-spinner" />
    <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">{label}</p>
  </div>
);

export default LoadingIndicator;
