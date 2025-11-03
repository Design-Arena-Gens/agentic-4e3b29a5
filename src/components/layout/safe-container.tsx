import { cn } from "@/lib/utils";

interface SafeContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function SafeContainer({ children, className }: SafeContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-10 xl:px-12 2xl:px-0",
        className,
      )}
    >
      {children}
    </div>
  );
}
