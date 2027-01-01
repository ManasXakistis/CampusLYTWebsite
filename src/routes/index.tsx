import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site/home";
import { Site } from "@/components/site/chrome";
import { listNews } from "@/lib/campus.functions";
import { fallbackNews } from "@/lib/campus/seed";

export const Route = createFileRoute("/")({
  loader: async () => {
    try {
      const news = await listNews();
      return { news: news.slice(0, 3) };
    } catch {
      return { news: fallbackNews };
    }
  },
  component: Home,
});

function Home() {
  const { news } = Route.useLoaderData();
  return (
    <Site>
      <HomePage news={news} />
    </Site>
  );
}
