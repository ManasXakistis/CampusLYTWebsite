import { i as Site, t as PageHero } from "./chrome-2xxfxGPh.mjs";
import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/privacy-UrwAz98R.js
var import_jsx_runtime = require_jsx_runtime();
var sections = [
	["Information we collect", "Institutional Google sign-in (your @vitbhopal.ac.in address and basic profile), the academic details you add (registration number, name, branch, year, state, city, bio, clubs, company), an optional profile photo, and an optional recovery email verified with a one-time code. Messages, group posts, and confessions are stored to deliver the product. We do not sell, rent, or trade personal information or chat content."],
	["Anonymity", "Anonymous chats are one-way until both people accept a reveal. A declined reveal has a 48-hour cooldown. Confessions use a rotating daily alias and are kept separate from chat backups. Hiding yourself on Explore removes you from discovery; it does not delete existing chats."],
	["How we use it", "To run profiles, discovery, messaging, groups, news, safety reports, and sign-in. Push notifications are optional and can be turned off per category. Backup to Google Drive, when you turn it on in the mobile app, is stored in your Drive — not sold as an ad profile."],
	["Sharing", "We share data with infrastructure needed to run the service (hosting, email delivery for invites and OTPs) and when the law requires it. Other students see what your privacy settings allow. We do not sell data to advertisers."],
	["Security", "Access uses your institutional Google account. Recovery codes are short-lived. Report tools and blocks are there for harassment. No method of transmission is perfect; use the report button and email campuslyt@gmail.com if an account is compromised."],
	["Retention and deletion", "You can request deletion from the Delete account page. We remove the account after verifying the request. Backups you placed in your own Google Drive are not deleted by us."],
	["Your controls", "Edit your profile, hide from Explore, block, report, mute, and manage notification categories. You can read this policy any time."],
	["Children", "CampusLYT is for college students who can sign in with a VIT Bhopal account. It is not directed at children under 13."],
	["Contact", "Privacy questions and grievances: campuslyt@gmail.com."]
];
function PrivacyPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Site, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
		kicker: "Legal",
		title: "Privacy Policy",
		lede: "How CampusLYT collects, uses, and protects information. We do not sell personal information or chat content."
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
export { PrivacyPage as component };
