import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GradientCardProps {
  children: ReactNode;
  className?: string;
  hoverEffect?: boolean;
  borderGradient?: boolean;
}

export function GradientCard({
  children,
  className,
  hoverEffect = true,
  borderGradient = false,
}: GradientCardProps) {
  return (
    <motion.div
      className={cn(
        "rounded-lg bg-card p-6 shadow-md",
        borderGradient && "border-2 border-transparent bg-origin-border",
        borderGradient && 
          "before:absolute before:inset-0 before:-z-10 before:rounded-lg before:bg-gradient-to-r before:from-accent before:to-primary before:p-[2px]",
        className
      )}
      whileHover={
        hoverEffect
          ? {
              y: -5,
              boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
            }
          : {}
      }
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {children}
    </motion.div>
  );
}