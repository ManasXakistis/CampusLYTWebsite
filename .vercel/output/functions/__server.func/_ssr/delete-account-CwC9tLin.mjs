import { i as Site, t as PageHero } from "./chrome-2xxfxGPh.mjs";
import { t as InboxForm } from "./forms-Cuig3b1w.mjs";
import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/delete-account-CwC9tLin.js
var import_jsx_runtime = require_jsx_runtime();
function DeletePage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Site, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
		kicker: "Account request",
		title: "Request account deletion",
		lede: "Tell us the email on the account. The team verifies it before anything is removed. Deletion covers your profile, messages stored by CampusLYT, and confession posts tied to you. A Google Drive backup in your own account stays yours to delete."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "mx-auto max-w-2xl px-4 py-12",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InboxForm, { kind: "delete" })
	})] });
}
export { DeletePage as component };
