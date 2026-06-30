import { cn } from "@/lib/utils";

export function Button({ className, variant = "default", ...props }) {
  const variants = {
    default: "bg-accent text-accent-foreground hover:bg-accent/90",
    ghost: "bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground",
    outline: "border border-border bg-transparent hover:bg-muted",
  };

  return (
    <button
      className={cn(
        "inline-flex h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
