import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Site } from "@/components/site/chrome";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

function AboutPage() {
  return (
    <Site>
      <PageHero
        kicker="About CampusLYT"
        title="One connected space for campus life"
        lede="CampusLYT brings students, seniors, juniors, alumni, and communities into one place — instead of scattering campus life across chat apps, noticeboards, and word of mouth."
      />
      <section className="mx-auto max-w-3xl space-y-4 px-4 py-12 text-base leading-relaxed text-muted">
        <h2 className="text-2xl font-extrabold text-ink">Why it exists</h2>
        <p>
          Every campus already has a network. It just lives in the wrong places. CampusLYT is a privacy-first
          collegiate network for verified VIT Bhopal students: discover people, talk one to one or in a club,
          and read news that isn’t a screenshot.
        </p>
        <h2 className="text-2xl font-extrabold text-ink">Who it’s for</h2>
        <p>
          Current students who want more than their immediate circle. Seniors and alumni who will actually
          answer. Clubs that need a room that can’t be accidentally renamed.
        </p>
        <h2 className="text-2xl font-extrabold text-ink">How anonymity works</h2>
        <p>
          You can connect with your name, or start hidden. In an anonymous chat the person who reached out
          knows who they wrote. The other person sees an alias until both agree to reveal. A declined reveal
          waits 48 hours. Confessions use a fresh daily alias and stay out of chat backups.
        </p>
        <Link to="/app" className="inline-flex h-12 items-center rounded-full bg-violet px-6 font-bold text-white">
          Explore preview
        </Link>
      </section>
    </Site>
  );
}
