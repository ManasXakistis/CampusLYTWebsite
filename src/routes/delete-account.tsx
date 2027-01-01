import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Site } from "@/components/site/chrome";
import { InboxForm } from "@/components/site/forms";

export const Route = createFileRoute("/delete-account")({
  component: DeletePage,
});

function DeletePage() {
  return (
    <Site>
      <PageHero
        kicker="Account request"
        title="Request account deletion"
        lede="Tell us the email on the account. The team verifies it before anything is removed. Deletion covers your profile, messages stored by CampusLYT, and confession posts tied to you. A Google Drive backup in your own account stays yours to delete."
      />
      <section className="mx-auto max-w-2xl px-4 py-12">
        <InboxForm kind="delete" />
      </section>
    </Site>
  );
}
