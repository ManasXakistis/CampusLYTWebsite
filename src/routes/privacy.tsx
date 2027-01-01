import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Site } from "@/components/site/chrome";

const sections = [
  [
    "Information we collect",
    "Institutional Google sign-in (your @vitbhopal.ac.in address and basic profile), the academic details you add (registration number, name, branch, year, state, city, bio, clubs, company), an optional profile photo, and an optional recovery email verified with a one-time code. Messages, group posts, and confessions are stored to deliver the product. We do not sell, rent, or trade personal information or chat content.",
  ],
  [
    "Anonymity",
    "Anonymous chats are one-way until both people accept a reveal. A declined reveal has a 48-hour cooldown. Confessions use a rotating daily alias and are kept separate from chat backups. Hiding yourself on Explore removes you from discovery; it does not delete existing chats.",
  ],
  [
    "How we use it",
    "To run profiles, discovery, messaging, groups, news, safety reports, and sign-in. Push notifications are optional and can be turned off per category. Backup to Google Drive, when you turn it on in the mobile app, is stored in your Drive — not sold as an ad profile.",
  ],
  [
    "Sharing",
    "We share data with infrastructure needed to run the service (hosting, email delivery for invites and OTPs) and when the law requires it. Other students see what your privacy settings allow. We do not sell data to advertisers.",
  ],
  [
    "Security",
    "Access uses your institutional Google account. Recovery codes are short-lived. Report tools and blocks are there for harassment. No method of transmission is perfect; use the report button and email campuslyt@gmail.com if an account is compromised.",
  ],
  [
    "Retention and deletion",
    "You can request deletion from the Delete account page. We remove the account after verifying the request. Backups you placed in your own Google Drive are not deleted by us.",
  ],
  [
    "Your controls",
    "Edit your profile, hide from Explore, block, report, mute, and manage notification categories. You can read this policy any time.",
  ],
  [
    "Children",
    "CampusLYT is for college students who can sign in with a VIT Bhopal account. It is not directed at children under 13.",
  ],
  [
    "Contact",
    "Privacy questions and grievances: campuslyt@gmail.com.",
  ],
];

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <Site>
      <PageHero
        kicker="Legal"
        title="Privacy Policy"
        lede="How CampusLYT collects, uses, and protects information. We do not sell personal information or chat content."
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
