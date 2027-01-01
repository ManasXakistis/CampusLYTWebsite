import { useState, type FormEvent } from "react";
import { sendContact } from "@/lib/campus.functions";
import { GROK_PROVIDERS, signIn } from "@/lib/auth/client";
import { SignInGate } from "@/lib/auth/gates";
import { useCurrentUser } from "@/lib/auth/use-current-user";

type Kind = "contact" | "delete";

export function InboxForm({ kind }: { kind: Kind }) {
  return (
    <SignInGate fallback={<SignInPrompt kind={kind} />}>
      <SignedInInboxForm kind={kind} />
    </SignInGate>
  );
}

function SignInPrompt({ kind }: { kind: Kind }) {
  const [error, setError] = useState("");

  async function beginSignIn(providerId: string) {
    setError("");
    try {
      const callbackURL =
        typeof window === "undefined" ? (kind === "delete" ? "/delete-account" : "/contact") : window.location.href;
      await signIn(providerId, { callbackURL });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign-in failed.");
    }
  }

  return (
    <div className="grid gap-4 rounded-3xl border border-line bg-paper p-5 md:p-7">
      <h2 className="text-xl font-extrabold">Sign in to send this {kind === "delete" ? "request" : "message"}</h2>
      <p className="text-sm leading-relaxed text-muted">
        Your submission will be saved in PostgreSQL and associated with your signed-in account.
      </p>
      {GROK_PROVIDERS.map((provider) => (
        <button
          key={provider.providerId}
          type="button"
          onClick={() => void beginSignIn(provider.providerId)}
          className="h-12 rounded-full border-2 border-ink font-bold hover:bg-cream"
        >
          Continue with {provider.label}
        </button>
      ))}
      {error ? <p className="text-sm font-semibold text-danger">{error}</p> : null}
    </div>
  );
}

function SignedInInboxForm({ kind }: { kind: Kind }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const user = useCurrentUser();

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setStatus("sending");
    setError("");
    try {
      await sendContact({
        data: {
          name: String(form.get("name") ?? ""),
          email: String(form.get("email") ?? ""),
          category: String(form.get("category") ?? ""),
          subject: String(form.get("subject") ?? (kind === "delete" ? "Account deletion" : "")),
          message: String(form.get("message") ?? ""),
          kind,
          website: String(form.get("website") ?? ""),
        },
      });
      setStatus("sent");
      event.currentTarget.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-3xl border-2 border-ink bg-paper p-6 shadow-[5px_5px_0_#16132b]">
        <h2 className="text-2xl font-extrabold">{kind === "delete" ? "Request saved" : "Message saved"}</h2>
        <p className="mt-2 text-muted">Your submission has been saved for the CampusLYT team to review.</p>
        <button type="button" className="mt-4 font-bold text-violet-deep" onClick={() => setStatus("idle")}>
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-3xl border border-line bg-paper p-5 md:p-7">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Name" name="name" placeholder="Your name" defaultValue={user?.displayName ?? ""} required />
        <Field
          label="Email"
          name="email"
          type="email"
          placeholder="you@vitbhopal.ac.in"
          defaultValue={user?.primaryEmail ?? ""}
          required
        />
      </div>
      {kind === "delete" ? (
        <Field label="Registration number (optional)" name="subject" placeholder="Your registration number" />
      ) : (
        <Field label="Subject" name="subject" placeholder="How can we help?" required />
      )}
      <label className="grid gap-1 text-sm font-bold">
        {kind === "delete" ? "Reason" : "Category"}
        <select name="category" className="h-12 rounded-xl border-2 border-ink bg-cream px-3 font-medium" defaultValue={kind === "delete" ? "Account" : "General"}>
          {(kind === "delete"
            ? ["No longer using CampusLYT", "Privacy concern", "Created another account", "Other"]
            : ["General", "Technical Issue", "Account", "Report", "Partnership", "Feedback"]
          ).map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-1 text-sm font-bold">
        {kind === "delete" ? "Details" : "Message"}
        <textarea
          name="message"
          required
          rows={5}
          placeholder={kind === "delete" ? "Tell us which account to remove." : "Tell us more…"}
          className="rounded-xl border-2 border-ink bg-cream px-3 py-3 font-medium"
        />
      </label>
      {kind === "delete" && (
        <label className="flex items-start gap-3 text-sm leading-relaxed">
          <input required type="checkbox" className="mt-1 size-4 accent-violet" />
          I understand this request may permanently remove the account and associated data after the team verifies it.
        </label>
      )}
      <label className="absolute -left-[9999px] h-px w-px overflow-hidden">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      {status === "error" && <p className="text-sm font-semibold text-danger">{error}</p>}
      <button
        type="submit"
        disabled={status === "sending"}
        className="h-12 rounded-full bg-violet text-base font-bold text-white disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : kind === "delete" ? "Submit deletion request" : "Send message"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  placeholder,
  type = "text",
  defaultValue,
  required,
}: {
  label: string;
  name: string;
  placeholder: string;
  type?: string;
  defaultValue?: string;
  required?: boolean;
}) {
  return (
    <label className="grid gap-1 text-sm font-bold">
      {label}
      <input
        name={name}
        type={type}
        defaultValue={defaultValue}
        required={required}
        placeholder={placeholder}
        className="h-12 rounded-xl border-2 border-ink bg-cream px-3 font-medium"
      />
    </label>
  );
}
