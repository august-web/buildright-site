import { cn } from "@/lib/utils";

interface GradientBackgroundProps {
  className?: string;
  variant?: "primary" | "accent" | "subtle";
}

export function GradientBackground({
  className,
  variant = "primary",
}: GradientBackgroundProps) {
  const gradientClasses = {
    primary: "bg-gradient-to-br from-primary to-primary-light",
    accent: "bg-gradient-to-br from-accent to-accent-light",
    subtle: "bg-gradient-to-br from-muted/50 to-muted",
  };

  return (
    <div
      className={cn(
        "absolute inset-0 -z-10 opacity-90",
        gradientClasses[variant],
        className
      )}
    />
  );
}