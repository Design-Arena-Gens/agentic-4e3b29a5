import type { ReactElement, SVGProps } from "react";
import { cn } from "@/lib/utils";

export type IconName =
  | "flame"
  | "spark"
  | "globe"
  | "compass"
  | "wave"
  | "leaf"
  | "burst"
  | "pulse";

const iconPaths: Record<
  IconName,
  {
    viewBox: string;
    paths: (props: SVGProps<SVGPathElement>) => ReactElement;
  }
> = {
  flame: {
    viewBox: "0 0 48 48",
    paths: () => (
      <>
        <path
          d="M24.6 5.2c.6 3-.4 5.9-2.4 8.7-3.1 4.4-2.8 7.3 2.3 8.7 5.1 1.4 7.4 5 7.4 9.6 0 7.4-6.1 11.8-12.8 11.8-7 0-13.1-4.4-13.1-12 0-4.8 2.1-9 6.1-13.4 4.1-4.6 6.3-8.3 5.5-13.7-.2-1.5 1.8-1.9 2.5-.7 1.4 2.4 2.8 4.1 4.5 5z"
        />
        <path
          d="M19.4 32.1c0 2.9 1.9 4.9 4.6 4.9 2.6 0 4.6-1.8 4.6-4.8 0-3.2-2.3-4.7-4.8-5.5-2.2-.7-4.4-1.7-5.4-3.1-1.2 2.4-1.9 4.8-1.9 8.5z"
          opacity="0.45"
        />
      </>
    ),
  },
  spark: {
    viewBox: "0 0 48 48",
    paths: () => (
      <>
        <path d="M24 6.5 28.7 19l12.8.2-10.3 7.5 3.8 12.3L24 31.8l-11 7.1 3.8-12.2-10.6-7.5L19 19l5-12.5z" />
      </>
    ),
  },
  globe: {
    viewBox: "0 0 48 48",
    paths: () => (
      <>
        <path d="M41 24c0 9.3-7.5 17-17 17S7 33.3 7 24 14.5 7 24 7s17 7.7 17 17z" />
        <path
          d="M24 7c5 4.3 8 10.3 8 17s-3.1 12.8-8 17c-5-4.2-8-10.3-8-17s3-12.7 8-17z"
          opacity="0.45"
        />
        <path
          d="M8.4 18.4c5.4 1.3 10.5 1.9 15.6 1.9s10.2-.6 15.6-1.9M39.6 29.7C34.3 28.4 29.2 27.8 24 27.8s-10.3.6-15.6 1.9"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </>
    ),
  },
  compass: {
    viewBox: "0 0 48 48",
    paths: () => (
      <>
        <path d="M42 24c0 9.8-8.2 18-18 18S6 33.8 6 24 14.2 6 24 6s18 8.2 18 18z" />
        <path
          d="m32 16-14 6-6 14 14-6 6-14z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="24" r="3.2" />
      </>
    ),
  },
  wave: {
    viewBox: "0 0 48 48",
    paths: () => (
      <>
        <path
          d="M8 28c4.5 0 4.5-5 9-5s4.5 5 9 5 4.5-5 9-5 4.5 5 9 5"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M8 20c4.5 0 4.5-5 9-5s4.5 5 9 5 4.5-5 9-5 4.5 5 9 5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.5"
        />
      </>
    ),
  },
  leaf: {
    viewBox: "0 0 48 48",
    paths: () => (
      <>
        <path d="M40.7 10.4C35 12.6 30 15.9 25.4 20.6c-4.7 4.6-7.9 9.5-10.2 15.1-1.5 3.7-2.7 7.6-3.3 11.9-2.1-4.2-3.3-8.4-3.3-12.5 0-6.4 2.4-12.2 7.2-17 6.8-6.8 16.9-10.6 24.9-7.7z" />
        <path
          d="M16.4 34.7c6.9.7 14.4-1.9 20.4-7.9"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </>
    ),
  },
  burst: {
    viewBox: "0 0 48 48",
    paths: () => (
      <>
        <path
          d="M24 4v8m0 24v8M4 24h8m24 0h8M11 11l5.6 5.6M31.4 31.4 37 37M11 37l5.6-5.6M31.4 16.6 37 11"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="24" cy="24" r="8" />
      </>
    ),
  },
  pulse: {
    viewBox: "0 0 48 48",
    paths: () => (
      <>
        <path
          d="M6 24c4.5 0 6.3-8 10.3-8s5.8 16 9.7 16 5.7-16 9.7-16S41 24 42 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path d="M6 32c7 0 12-8 18-8s11 8 18 8" opacity="0.4" />
      </>
    ),
  },
};

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "viewBox"> {
  name: IconName;
  tone?: "primary" | "secondary" | "accent" | "contrast";
}

const toneMap: Record<NonNullable<IconProps["tone"]>, string> = {
  primary: "from-amber-400 to-orange-500",
  secondary: "from-emerald-300 to-teal-500",
  accent: "from-rose-400 to-purple-500",
  contrast: "from-cyan-300 to-blue-500",
};

export function Icon({
  name,
  className,
  tone = "primary",
  ...props
}: IconProps) {
  const icon = iconPaths[name];
  if (!icon) return null;

  return (
    <span
      className={cn(
        "inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br p-[2px] text-background shadow-[0_8px_20px_rgba(17,24,39,0.25)]",
        toneMap[tone],
        className,
      )}
    >
      <svg
        role="img"
        aria-hidden="true"
        viewBox={icon.viewBox}
        className="h-9 w-9 text-background"
        {...props}
      >
        {icon.paths({} as SVGProps<SVGPathElement>)}
      </svg>
    </span>
  );
}
