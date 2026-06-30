import { cn } from "@/lib/utils";

export function Input({ className, ...props }) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-md border border-border bg-muted px-3 text-sm font-medium text-foreground outline-none transition-colors focus:border-accent",
        className
      )}
      {...props}
    />
  );
}
