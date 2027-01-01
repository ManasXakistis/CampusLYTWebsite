import { o as __toESM } from "../_runtime.mjs";
import { qt as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as sendContact } from "./router-CPAUtsxW.mjs";
import { t as GROK_PROVIDERS } from "./server-Dp--w6y1.mjs";
import { r as signIn } from "./client-LM-FwMph.mjs";
import { r as SignInGate, s as useCurrentUser } from "./chrome-2xxfxGPh.mjs";
// node_modules/.nitro/vite/services/ssr/assets/forms-Cuig3b1w.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function InboxForm({ kind }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignInGate, {
		fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignInPrompt, { kind }),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignedInInboxForm, { kind })
	});
}
function SignInPrompt({ kind }) {
	const [error, setError] = (0, import_react.useState)("");
	async function beginSignIn(providerId) {
		setError("");
		try {
			const callbackURL = typeof window === "undefined" ? kind === "delete" ? "/delete-account" : "/contact" : window.location.href;
			await signIn(providerId, { callbackURL });
		} catch (err) {
			setError(err instanceof Error ? err.message : "Sign-in failed.");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 rounded-3xl border border-line bg-paper p-5 md:p-7",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "text-xl font-extrabold",
				children: ["Sign in to send this ", kind === "delete" ? "request" : "message"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-relaxed text-muted",
				children: "Your submission will be saved in PostgreSQL and associated with your signed-in account."
			}),
			GROK_PROVIDERS.map((provider) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => void beginSignIn(provider.providerId),
				className: "h-12 rounded-full border-2 border-ink font-bold hover:bg-cream",
				children: ["Continue with ", provider.label]
			}, provider.providerId)),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-semibold text-danger",
				children: error
			}) : null
		]
	});
}
function SignedInInboxForm({ kind }) {
	const [status, setStatus] = (0, import_react.useState)("idle");
	const [error, setError] = (0, import_react.useState)("");
	const user = useCurrentUser();
	async function onSubmit(event) {
		event.preventDefault();
		const form = new FormData(event.currentTarget);
		setStatus("sending");
		setError("");
		try {
			await sendContact({ data: {
				name: String(form.get("name") ?? ""),
				email: String(form.get("email") ?? ""),
				category: String(form.get("category") ?? ""),
				subject: String(form.get("subject") ?? (kind === "delete" ? "Account deletion" : "")),
				message: String(form.get("message") ?? ""),
				kind,
				website: String(form.get("website") ?? "")
			} });
			setStatus("sent");
			event.currentTarget.reset();
		} catch (err) {
			setStatus("error");
			setError(err instanceof Error ? err.message : "Something went wrong.");
		}
	}
	if (status === "sent") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-3xl border-2 border-ink bg-paper p-6 shadow-[5px_5px_0_#16132b]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-extrabold",
				children: kind === "delete" ? "Request saved" : "Message saved"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted",
				children: "Your submission has been saved for the CampusLYT team to review."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "mt-4 font-bold text-violet-deep",
				onClick: () => setStatus("idle"),
				children: "Send another"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit,
		className: "grid gap-4 rounded-3xl border border-line bg-paper p-5 md:p-7",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Name",
					name: "name",
					placeholder: "Your name",
					defaultValue: user?.displayName ?? "",
					required: true
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Email",
					name: "email",
					type: "email",
					placeholder: "you@vitbhopal.ac.in",
					defaultValue: user?.primaryEmail ?? "",
					required: true
				})]
			}),
			kind === "delete" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Registration number (optional)",
				name: "subject",
				placeholder: "Your registration number"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Subject",
				name: "subject",
				placeholder: "How can we help?",
				required: true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "grid gap-1 text-sm font-bold",
				children: [kind === "delete" ? "Reason" : "Category", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					name: "category",
					className: "h-12 rounded-xl border-2 border-ink bg-cream px-3 font-medium",
					defaultValue: kind === "delete" ? "Account" : "General",
					children: (kind === "delete" ? [
						"No longer using CampusLYT",
						"Privacy concern",
						"Created another account",
						"Other"
					] : [
						"General",
						"Technical Issue",
						"Account",
						"Report",
						"Partnership",
						"Feedback"
					]).map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: option }, option))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "grid gap-1 text-sm font-bold",
				children: [kind === "delete" ? "Details" : "Message", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					name: "message",
					required: true,
					rows: 5,
					placeholder: kind === "delete" ? "Tell us which account to remove." : "Tell us more…",
					className: "rounded-xl border-2 border-ink bg-cream px-3 py-3 font-medium"
				})]
			}),
			kind === "delete" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex items-start gap-3 text-sm leading-relaxed",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					required: true,
					type: "checkbox",
					className: "mt-1 size-4 accent-violet"
				}), "I understand this request may permanently remove the account and associated data after the team verifies it."]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "absolute -left-[9999px] h-px w-px overflow-hidden",
				children: ["Website", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					name: "website",
					tabIndex: -1,
					autoComplete: "off"
				})]
			}),
			status === "error" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-semibold text-danger",
				children: error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "submit",
				disabled: status === "sending",
				className: "h-12 rounded-full bg-violet text-base font-bold text-white disabled:opacity-60",
				children: status === "sending" ? "Sending…" : kind === "delete" ? "Submit deletion request" : "Send message"
			})
		]
	});
}
function Field({ label, name, placeholder, type = "text", defaultValue, required }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "grid gap-1 text-sm font-bold",
		children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			name,
			type,
			defaultValue,
			required,
			placeholder,
			className: "h-12 rounded-xl border-2 border-ink bg-cream px-3 font-medium"
		})]
	});
}
export { InboxForm as t };
