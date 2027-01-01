import { i as Site, t as PageHero } from "./chrome-2xxfxGPh.mjs";
import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/community-guidelines-CHOe7clF.js
var import_jsx_runtime = require_jsx_runtime();
var sections = [
	["Be respectful", "Treat every student, senior, and alumnus the way you’d want to be treated. Harassment, hate, and bullying are not allowed — including inside anonymous chats and confessions."],
	["Be authentic", "Use your own campus identity. Impersonation and fake registration numbers get removed."],
	["Keep it safe", "Don’t share someone else’s private information, photos, or chats without consent. Anonymous is not a disguise for threats."],
	["Clubs and groups", "Official club rooms stay named and owned by the club. Don’t spam buy-and-sell or lost-and-found."],
	["Reporting", "Every profile, message, and confession can be reported. Repeated reports can hide content automatically while a person reviews it. You can see your own report history in the app."]
];
function GuidelinesPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Site, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
		kicker: "Community",
		title: "Community Guidelines",
		lede: "What everyone on CampusLYT is expected to do — in Explore, chats, groups, and confessions."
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
export { GuidelinesPage as component };
