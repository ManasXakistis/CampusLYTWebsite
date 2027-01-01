import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Site } from "@/components/site/chrome";
import { getNews, reactToNews } from "@/lib/campus.functions";
import type { NewsItem } from "@/lib/campus/seed";

export const Route = createFileRoute("/news/$slug")({
  loader: async ({ params }) => {
    const article = await getNews({ data: params.slug });
    return { article };
  },
  component: ArticlePage,
});

function ArticlePage() {
  const initial = Route.useLoaderData().article;
  const [article, setArticle] = useState<NewsItem | null>(initial);
  const [vote, setVote] = useState<"up" | "down" | null>(null);
  const [error, setError] = useState("");

  if (!article) {
    return (
      <Site>
        <section className="mx-auto max-w-3xl px-4 py-20">
          <h1 className="text-3xl font-extrabold">Story not found</h1>
          <Link to="/news" className="mt-4 inline-flex font-bold text-violet-deep">
            Back to news
          </Link>
        </section>
      </Site>
    );
  }

  async function react(direction: "up" | "down") {
    if (!article || vote) return;
    setVote(direction);
    const updated = await reactToNews({ data: { slug: article.slug, vote: direction } });
    if (!updated) {
      setError("Couldn’t save that reaction.");
      return;
    }
    setArticle(updated);
  }

  return (
    <Site>
      <article className="mx-auto max-w-3xl px-4 py-12">
        <Link to="/news" className="text-sm font-bold text-violet-deep">
          All news
        </Link>
        <p className="mt-4 text-sm font-bold uppercase tracking-wide text-violet-deep">{article.category}</p>
        <h1 className="mt-2 text-4xl font-extrabold leading-tight">{article.title}</h1>
        <p className="mt-3 text-sm text-muted">{article.publishedOn}</p>
        <div className="mt-4 flex gap-2">
          <button type="button" onClick={() => react("up")} className="h-11 rounded-full border border-line bg-paper px-4 font-bold">
            Up {article.upVotes}
          </button>
          <button type="button" onClick={() => react("down")} className="h-11 rounded-full border border-line bg-paper px-4 font-bold">
            Down {article.downVotes}
          </button>
        </div>
        {error && <p className="mt-2 text-sm text-danger">{error}</p>}
        <p className="mt-6 text-lg text-muted">{article.summary}</p>
        {article.body.split("\n\n").map((paragraph) => (
          <p key={paragraph.slice(0, 32)} className="mt-4 leading-relaxed">
            {paragraph}
          </p>
        ))}
      </article>
    </Site>
  );
}
