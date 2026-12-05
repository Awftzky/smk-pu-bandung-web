import type { ReactNode } from "react";

export function Empty({
  title,
  description,
  children,
  heading: Heading = "h2",
}: {
  title: string;
  description: string;
  children?: ReactNode;
  heading?: "h2" | "h3";
}) {
  return (
    <div className="flex min-w-0 flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-slate-300 px-5 py-8 text-center sm:py-10">
      <Heading className="text-xl font-extrabold text-slate-950">
        {title}
      </Heading>
      <p className="max-w-sm text-sm leading-6 text-slate-600">{description}</p>
      {children}
    </div>
  );
}
