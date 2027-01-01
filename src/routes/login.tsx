import { createFileRoute, Link } from "@tanstack/react-router";
import { SignInButtons, SignInGate } from "@/lib/auth/gates";
import { PageHero, Site } from "@/components/site/chrome";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

function LoginPage() {
  return (
    <Site>
      <PageHero
        kicker="CampusLYT account"
        title="Sign in to continue"
        lede="Sign in securely to send contact messages or account-deletion requests."
      />
      <section className="mx-auto grid max-w-xl gap-5 px-4 py-12">
        <SignInGate
          fallback={
            <div className="grid gap-4 rounded-3xl border border-line bg-paper p-5 md:p-7">
              <SignInButtons />
            </div>
          }
        >
          <div className="grid gap-3 rounded-3xl border border-line bg-paper p-5 md:p-7">
            <p className="font-semibold">You’re signed in.</p>
            <Link to="/contact" className="font-bold text-violet-deep">
              Send a message
            </Link>
            <Link to="/delete-account" className="font-bold text-violet-deep">
              Request account deletion
            </Link>
          </div>
        </SignInGate>
      </section>
    </Site>
  );
}
