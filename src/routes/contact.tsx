import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Site } from "@/components/site/chrome";
import { InboxForm } from "@/components/site/forms";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});

function ContactPage() {
  return (
    <Site>
      <PageHero
        kicker="Support"
        title="We're here to help"
        lede="Questions, a bug, a report, or a partnership. Sign in to save your message securely for the CampusLYT team."
      />
      <section className="mx-auto max-w-2xl px-4 py-12">
        <InboxForm kind="contact" />
      </section>
    </Site>
  );
}
