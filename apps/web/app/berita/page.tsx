import { NewsExplorer } from "../../components/NewsExplorer";
import { PageIntro } from "../../components/PageIntro";
import { newsArticles } from "../../lib/content";

export default function NewsPage() {
  const articles = newsArticles.map(
    ({
      id,
      title,
      slug,
      excerpt,
      department,
      publishedAt,
      category,
      image,
    }) => ({
      id,
      title,
      slug,
      excerpt,
      department,
      publishedAt,
      category,
      image,
    }),
  );
  return (
    <>
      <PageIntro
        eyebrow="Berita"
        title="Cerita, karya, dan perkembangan terbaru."
        description="Satu sumber berita sekolah untuk seluruh program, departemen, prestasi, dan kemitraan."
      />
      <section className="section-shell py-16 lg:py-24">
        {articles.length > 0 && (
          <p className="mb-5 text-sm text-slate-600">
            Konten contoh untuk pratinjau.
          </p>
        )}
        <NewsExplorer articles={articles} />
      </section>
    </>
  );
}
