import { i as Site, t as PageHero } from "./chrome-2xxfxGPh.mjs";
import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/terms-BRrxHJLr.js
var import_jsx_runtime = require_jsx_runtime();
var sections = [
	["Eligibility", "CampusLYT is for VIT Bhopal students and alumni who can sign in with a valid institutional Google account. Don’t create an account for someone else or impersonate a student."],
	["Your account", "You’re responsible for activity under your account. Tell campuslyt@gmail.com if you think someone else got in. A recovery email is optional and must be an inbox you control."],
	["Anonymity and reveal", "Anonymous connection is one-way until both people accept a reveal. Don’t use anonymity to harass, threaten, or dox anyone. A declined reveal cannot be spammed — the cooldown is 48 hours."],
	["Acceptable use", "No harassment, hate, sexual content involving minors, scams, or posting someone else’s private information. Official club groups can’t be renamed or deleted by regular members. Reports can lead to removal."],
	["Your content", "You keep ownership of what you post. You give CampusLYT permission to store and display it so the service works — including delivering a message to the person you sent it to. Confessions are public to the campus under an alias."],
	["Invites", "Anonymous invites go only to VIT Bhopal addresses, from the templates, and they count against a daily limit. Don’t use them to spam."],
	["News and ads", "Campus news is editorial. Sponsored cards, if shown in the app, are labeled and can be counted for impressions and clicks. They are not a reason we sell your chats."],
	["Disclaimers", "CampusLYT is a student communication tool, not an official university office and not a guarantee of internships, safety, or uptime. The website preview stores chats on your device only."],
	["Law", "These terms are governed by the laws of India. Disputes should start with an email to campuslyt@gmail.com so they can be resolved before anyone files anything."]
];
function TermsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Site, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
		kicker: "Legal",
		title: "Terms & Conditions",
		lede: "The short version of how CampusLYT is meant to be used. The mobile app is the full product; this website includes a preview plus the public pages."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "mx-auto max-w-3xl space-y-6 px-4 py-12",
		children: sections.map(([title, text]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-xl font-extrabold",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm leading-relaxed text-muted",
			children: text
		})] }, title))
	})] });
}
export { TermsPage as component };
