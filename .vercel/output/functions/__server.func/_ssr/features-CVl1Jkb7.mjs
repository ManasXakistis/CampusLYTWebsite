import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Site, t as PageHero } from "./chrome-2xxfxGPh.mjs";
// node_modules/.nitro/vite/services/ssr/assets/features-CVl1Jkb7.js
var import_jsx_runtime = require_jsx_runtime();
var items = [
	["College-only sign up", "Students sign in with a VIT Bhopal Google account and a short onboarding check before full access."],
	["Recovery email", "Link a personal backup email so you can still sign in if the college mailbox is locked."],
	["Explore", "Swipe cards or scan a grid. Filter by club, branch, batch, state, and city."],
	["Search", "Find people by name, company, or registration number, plus group search."],
	["Anonymous & direct", "Start anonymous, or show your name immediately. In anonymous chats you know who you wrote; they see an alias until both reveal."],
	["Identity reveal", "Request, accept, or decline a reveal. A decline starts a 48-hour cooldown."],
	["1:1 chat", "Text, up to five images, voice notes, reply, edit, delete, copy, forward, and read receipts."],
	["Chat themes", "Presets, bubble colors, text size, and a wallpaper for each conversation."],
	["Shared media", "Images and voice notes from a chat, in one gallery."],
	["Groups", "Public rooms (buy & sell, lost & found, hostels) and private groups with invite links, roles, and real-identity messaging."],
	["Official club groups", "Verified groups with reserved names that members can’t delete or rename."],
	["Profiles & links", "Photo, bio, branch, clubs, company, location, Explore visibility, and a share link with a rich preview."],
	["Peer invites", "Invite an unregistered classmate by email with a template. Daily limit applies."],
	["Campus confessions", "Anonymous campus feed, a fresh daily alias, replies, delete, and report. Kept out of chat backups."],
	["Events", "Confessions is live. Campus Radar, Polls, and the 11:11 Initiative are marked coming soon."],
	["Daily campus news", "Articles with a summary and thumbs up or down."],
	["Block & report", "Block someone, report an account or confession, and see your report history."],
	["Notifications", "Alerts for messages, connections, groups, and news, plus sound and haptics."],
	["Drive backup", "Back up 1:1 chats, groups, and media to your own Google Drive and restore on a new phone."]
];
function FeaturesPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Site, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			kicker: "What's inside",
			title: "Built for every part of campus life",
			lede: "From finding your people to the noticeboard that doesn’t live in ten chats."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mx-auto grid max-w-6xl gap-3 px-4 py-12 sm:grid-cols-2",
			children: items.map(([title, text]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-2xl border border-line bg-paper p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-bold",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm leading-relaxed text-muted",
					children: text
				})]
			}, title))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-6xl px-4 pb-16",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/app",
				className: "inline-flex h-12 items-center rounded-full bg-violet px-6 font-bold text-white",
				children: "Explore preview"
			})
		})
	] });
}
export { FeaturesPage as component };
