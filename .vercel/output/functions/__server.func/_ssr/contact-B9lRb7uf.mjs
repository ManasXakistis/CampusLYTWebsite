import { i as Site, t as PageHero } from "./chrome-2xxfxGPh.mjs";
import { t as InboxForm } from "./forms-Cuig3b1w.mjs";
import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/contact-B9lRb7uf.js
var import_jsx_runtime = require_jsx_runtime();
function ContactPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Site, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
		kicker: "Support",
		title: "We're here to help",
		lede: "Questions, a bug, a report, or a partnership. Sign in to save your message securely for the CampusLYT team."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "mx-auto max-w-2xl px-4 py-12",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InboxForm, { kind: "contact" })
	})] });
}
export { ContactPage as component };
