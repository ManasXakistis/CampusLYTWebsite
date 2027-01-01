import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Site, t as PageHero } from "./chrome-2xxfxGPh.mjs";
import { r as Route$2 } from "./router-CPAUtsxW.mjs";
// node_modules/.nitro/vite/services/ssr/assets/news-ZxsaTzae.js
var import_jsx_runtime = require_jsx_runtime();
function NewsIndex() {
	const { news } = Route$2.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Site, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
		kicker: "Noticeboard",
		title: "Campus news",
		lede: "Published stories for VIT Bhopal. Reactions are counted live — thumbs up or down on a story updates the desk for everyone."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "mx-auto grid max-w-3xl gap-4 px-4 py-12",
		children: news.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/news/$slug",
			params: { slug: item.slug },
			className: "rounded-2xl border border-line bg-paper p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-bold uppercase tracking-wide text-violet-deep",
					children: item.category
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 text-2xl font-extrabold leading-snug",
					children: item.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: item.summary
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-xs text-muted",
					children: [
						item.publishedOn,
						" · ",
						item.upVotes,
						" up · ",
						item.downVotes,
						" down"
					]
				})
			]
		}, item.slug))
	})] });
}
export { NewsIndex as component };
