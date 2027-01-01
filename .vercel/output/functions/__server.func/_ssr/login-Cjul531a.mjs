import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Site, n as SignInButtons, r as SignInGate, t as PageHero } from "./chrome-2xxfxGPh.mjs";
// node_modules/.nitro/vite/services/ssr/assets/login-Cjul531a.js
var import_jsx_runtime = require_jsx_runtime();
function LoginPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Site, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
		kicker: "CampusLYT account",
		title: "Sign in to continue",
		lede: "Sign in securely to send contact messages or account-deletion requests."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "mx-auto grid max-w-xl gap-5 px-4 py-12",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignInGate, {
			fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 rounded-3xl border border-line bg-paper p-5 md:p-7",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignInButtons, {})
			}),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 rounded-3xl border border-line bg-paper p-5 md:p-7",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold",
						children: "You’re signed in."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/contact",
						className: "font-bold text-violet-deep",
						children: "Send a message"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/delete-account",
						className: "font-bold text-violet-deep",
						children: "Request account deletion"
					})
				]
			})
		})
	})] });
}
export { LoginPage as component };
