export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="border-b border-slate-200 bg-[#f8fafc]">
      <div className="section-shell py-16 sm:py-24">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-5 max-w-5xl text-4xl leading-tight font-extrabold wrap-anywhere tracking-[-.065em] text-slate-950 sm:text-[clamp(3rem,7vw,7.5rem)] sm:leading-[.88]">
          {title}
        </h1>
        {description && (
          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
