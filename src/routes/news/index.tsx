import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Site } from "@/components/site/chrome";
import { listNews } from "@/lib/campus.functions";
import { fallbackNews } from "@/lib/campus/seed";

export const Route = createFileRoute("/news/")({
  loader: async () => {
    try {
      return { news: await listNews() };
    } catch {
      return { news: fallbackNews };
    }
  },
  component: NewsIndex,
});

function NewsIndex() {
  const { news } = Route.useLoaderData();
  return (
    <Site>
      <PageHero
        kicker="Noticeboard"
        title="Campus news"
        lede="Published stories for VIT Bhopal. Reactions are counted live — thumbs up or down on a story updates the desk for everyone."
      />
      <section className="mx-auto grid max-w-3xl gap-4 px-4 py-12">
        {news.map((item) => (
          <Link key={item.slug} to="/news/$slug" params={{ slug: item.slug }} className="rounded-2xl border border-line bg-paper p-5">
            <p className="text-xs font-bold uppercase tracking-wide text-violet-deep">{item.category}</p>
            <h2 className="mt-2 text-2xl font-extrabold leading-snug">{item.title}</h2>
            <p className="mt-2 text-sm text-muted">{item.summary}</p>
            <p className="mt-3 text-xs text-muted">
              {item.publishedOn} · {item.upVotes} up · {item.downVotes} down
            </p>
          </Link>
        ))}
      </section>
    </Site>
  );
}
