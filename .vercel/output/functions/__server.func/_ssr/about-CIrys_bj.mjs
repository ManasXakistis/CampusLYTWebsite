import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Site, t as PageHero } from "./chrome-2xxfxGPh.mjs";
// node_modules/.nitro/vite/services/ssr/assets/about-CIrys_bj.js
var import_jsx_runtime = require_jsx_runtime();
function AboutPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Site, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
		kicker: "About CampusLYT",
		title: "One connected space for campus life",
		lede: "CampusLYT brings students, seniors, juniors, alumni, and communities into one place — instead of scattering campus life across chat apps, noticeboards, and word of mouth."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-3xl space-y-4 px-4 py-12 text-base leading-relaxed text-muted",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-extrabold text-ink",
				children: "Why it exists"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Every campus already has a network. It just lives in the wrong places. CampusLYT is a privacy-first collegiate network for verified VIT Bhopal students: discover people, talk one to one or in a club, and read news that isn’t a screenshot." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-extrabold text-ink",
				children: "Who it’s for"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Current students who want more than their immediate circle. Seniors and alumni who will actually answer. Clubs that need a room that can’t be accidentally renamed." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-extrabold text-ink",
				children: "How anonymity works"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "You can connect with your name, or start hidden. In an anonymous chat the person who reached out knows who they wrote. The other person sees an alias until both agree to reveal. A declined reveal waits 48 hours. Confessions use a fresh daily alias and stay out of chat backups." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/app",
				className: "inline-flex h-12 items-center rounded-full bg-violet px-6 font-bold text-white",
				children: "Explore preview"
			})
		]
	})] });
}
export { AboutPage as component };
