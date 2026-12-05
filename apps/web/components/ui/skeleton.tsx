import type { ComponentProps } from "react";

export function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={`rounded-md bg-slate-400/35 motion-safe:animate-pulse ${className ?? ""}`}
      {...props}
    />
  );
}
