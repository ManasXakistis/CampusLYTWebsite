import { o as __toESM } from "./_runtime.mjs";
import { qt as require_react, x as require_jsx_runtime, y as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { i as Site } from "./_ssr/chrome-2xxfxGPh.mjs";
import { n as Route$1, s as reactToNews } from "./_ssr/router-CPAUtsxW.mjs";
// node_modules/.nitro/vite/services/ssr/assets/_slug-FeQeAF55.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ArticlePage() {
	const initial = Route$1.useLoaderData().article;
	const [article, setArticle] = (0, import_react.useState)(initial);
	const [vote, setVote] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)("");
	if (!article) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Site, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-3xl px-4 py-20",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-3xl font-extrabold",
			children: "Story not found"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/news",
			className: "mt-4 inline-flex font-bold text-violet-deep",
			children: "Back to news"
		})]
	}) });
	async function react(direction) {
		if (!article || vote) return;
		setVote(direction);
		const updated = await reactToNews({ data: {
			slug: article.slug,
			vote: direction
		} });
		if (!updated) {
			setError("Couldn’t save that reaction.");
			return;
		}
		setArticle(updated);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Site, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "mx-auto max-w-3xl px-4 py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/news",
				className: "text-sm font-bold text-violet-deep",
				children: "All news"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm font-bold uppercase tracking-wide text-violet-deep",
				children: article.category
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 text-4xl font-extrabold leading-tight",
				children: article.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-muted",
				children: article.publishedOn
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => react("up"),
					className: "h-11 rounded-full border border-line bg-paper px-4 font-bold",
					children: ["Up ", article.upVotes]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => react("down"),
					className: "h-11 rounded-full border border-line bg-paper px-4 font-bold",
					children: ["Down ", article.downVotes]
				})]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-danger",
				children: error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-lg text-muted",
				children: article.summary
			}),
			article.body.split("\n\n").map((paragraph) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 leading-relaxed",
				children: paragraph
			}, paragraph.slice(0, 32)))
		]
	}) });
}
export { ArticlePage as component };
