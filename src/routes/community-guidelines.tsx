import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Site } from "@/components/site/chrome";

const sections = [
  ["Be respectful", "Treat every student, senior, and alumnus the way you’d want to be treated. Harassment, hate, and bullying are not allowed — including inside anonymous chats and confessions."],
  ["Be authentic", "Use your own campus identity. Impersonation and fake registration numbers get removed."],
  ["Keep it safe", "Don’t share someone else’s private information, photos, or chats without consent. Anonymous is not a disguise for threats."],
  ["Clubs and groups", "Official club rooms stay named and owned by the club. Don’t spam buy-and-sell or lost-and-found."],
  ["Reporting", "Every profile, message, and confession can be reported. Repeated reports can hide content automatically while a person reviews it. You can see your own report history in the app."],
];

export const Route = createFileRoute("/community-guidelines")({
  component: GuidelinesPage,
});

function GuidelinesPage() {
  return (
    <Site>
      <PageHero
        kicker="Community"
        title="Community Guidelines"
        lede="What everyone on CampusLYT is expected to do — in Explore, chats, groups, and confessions."
      />
      <section className="mx-auto max-w-3xl space-y-6 px-4 py-12">
        {sections.map(([title, text]) => (
          <article key={title}>
            <h2 className="text-xl font-extrabold">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
          </article>
        ))}
      </section>
    </Site>
  );
}
