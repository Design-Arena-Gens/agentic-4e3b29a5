import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface RhythmButtonProps {
  label: string;
  sublabel?: string;
  variant?: "primary" | "secondary" | "ghost";
  icon?: React.ReactNode;
  className?: string;
}

export function RhythmButton({
  label,
  sublabel,
  variant = "primary",
  icon,
  className,
}: RhythmButtonProps) {
  const base = {
    primary:
      "bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 text-slate-950",
    secondary:
      "bg-slate-900/80 text-white border border-white/10 backdrop-blur-md",
    ghost:
      "bg-white/10 text-white border border-white/20 hover:bg-white/15 backdrop-blur",
  };

  return (
    <motion.button
      whileHover={{ y: -3, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 18,
      }}
      className={cn(
        "group relative flex min-h-12 min-w-[48px] items-center gap-3 overflow-hidden rounded-full px-6 py-3 text-sm font-semibold tracking-tight shadow-lg focus:outline-none focus:ring-4 focus:ring-amber-400/40",
        base[variant],
        className,
      )}
    >
      <motion.span
        aria-hidden="true"
        layoutId={`pulse-${label}`}
        className={cn(
          "absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100",
          variant === "primary"
            ? "bg-white/40"
            : "bg-gradient-to-br from-white/10 to-white/0",
        )}
      />
      {icon && (
        <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-lg text-white">
          {icon}
        </span>
      )}
      <span className="relative flex flex-col text-left leading-tight text-pretty">
        <span>{label}</span>
        {sublabel && (
          <span className="text-xs font-normal opacity-80">{sublabel}</span>
        )}
      </span>
    </motion.button>
  );
}
