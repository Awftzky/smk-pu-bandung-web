import Link from "next/link";
import { notFound } from "next/navigation";
import { LoadingImage } from "../../../components/LoadingImage";
import { newsArticles } from "../../../lib/content";

export function generateStaticParams() {
  return newsArticles.map(({ slug }) => ({ slug }));
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = newsArticles.find((item) => item.slug === slug);
  if (!article) notFound();

  return (
    <article>
      <header className="section-shell py-14 sm:py-20">
        <Link href="/berita" className="text-sm font-extrabold text-brand-text">
          <span aria-hidden="true">← </span>Kembali ke berita
        </Link>
        <p className="eyebrow mt-10">
          {article.category} · {article.department}
        </p>
        <h1 className="mt-6 max-w-5xl text-[clamp(2.25rem,6vw,6.7rem)] leading-[.95] font-extrabold tracking-[-.05em]">
          {article.title}
        </h1>
        <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-slate-600">
          <time dateTime={article.publishedAt}>
            {new Intl.DateTimeFormat("id-ID", {
              dateStyle: "long",
              timeZone: "UTC",
            }).format(new Date(article.publishedAt))}
          </time>
          <span>{article.author}</span>
          <span>Berita contoh</span>
        </div>
      </header>
      {article.image && (
        <div className="section-shell">
          <div className="relative aspect-video overflow-hidden bg-slate-200">
            <LoadingImage
              src={article.image.url}
              alt={article.image.alt}
              sizes="(min-width: 1440px) 1376px, 100vw"
              className="object-cover"
              loading="eager"
            />
          </div>
        </div>
      )}
      <div className="section-shell py-14 lg:py-20">
        <div className="max-w-3xl space-y-6 text-lg leading-8 text-slate-700">
          <p className="text-xl font-bold text-slate-950">{article.excerpt}</p>
          {article.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <ul aria-label="Topik berita" className="flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-orange-50 px-4 py-2 text-xs font-bold text-brand-text"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
