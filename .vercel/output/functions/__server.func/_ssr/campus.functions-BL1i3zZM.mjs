import { i as TSS_SERVER_FUNCTION, r as createServerFn } from "./ssr.mjs";
import { i as fallbackNews, t as authMiddleware } from "./seed-DmLZYqGW.mjs";
// node_modules/.nitro/vite/services/ssr/assets/campus.functions-BL1i3zZM.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var SEED = fallbackNews;
async function sqlOrNull() {
	try {
		const { getSql } = await import("./db-DjJ78Sen.mjs").then((n) => n.t).then((n) => n.t);
		return await getSql();
	} catch (error) {
		console.error("[campus] database unavailable", error);
		return null;
	}
}
async function ensureNews(sql) {
	const existing = await sql`select count(*)::int as n from news`;
	if (Number(existing[0]?.n ?? 0) > 0) return;
	for (const item of SEED) await sql.query(`insert into news (slug, title, summary, body, category, published_on, up_votes, down_votes)
       values ($1, $2, $3, $4, $5, $6, $7, $8)
       on conflict (slug) do nothing`, [
		item.slug,
		item.title,
		item.summary,
		item.body,
		item.category,
		item.publishedOn,
		item.upVotes,
		item.downVotes
	]);
}
function mapNews(row) {
	return {
		id: Number(row.id),
		slug: String(row.slug),
		title: String(row.title),
		summary: String(row.summary),
		body: String(row.body),
		category: String(row.category),
		publishedOn: String(row.published_on).slice(0, 10),
		upVotes: Number(row.up_votes),
		downVotes: Number(row.down_votes)
	};
}
var listNews_createServerFn_handler = createServerRpc({
	id: "fbba428145608d71c6b2d883b076b7c2e16033491063f7299f458224efd38486",
	name: "listNews",
	filename: "src/lib/campus.functions.ts"
}, (opts) => listNews.__executeServer(opts));
var listNews = createServerFn({ method: "GET" }).handler(listNews_createServerFn_handler, async () => {
	const sql = await sqlOrNull();
	if (!sql) return SEED;
	await ensureNews(sql);
	return (await sql`
    select id, slug, title, summary, body, category, published_on, up_votes, down_votes
    from news
    order by published_on desc, id desc
  `).map(mapNews);
});
var getNews_createServerFn_handler = createServerRpc({
	id: "15e85912896bbbb826d60b98cb323a17cd95642a374be5703f27266ab717fad1",
	name: "getNews",
	filename: "src/lib/campus.functions.ts"
}, (opts) => getNews.__executeServer(opts));
var getNews = createServerFn({ method: "GET" }).validator((slug) => {
	if (typeof slug !== "string" || slug.length < 1 || slug.length > 80) throw new Error("Unknown article");
	return slug;
}).handler(getNews_createServerFn_handler, async ({ data: slug }) => {
	const sql = await sqlOrNull();
	if (!sql) return SEED.find((item) => item.slug === slug) ?? null;
	await ensureNews(sql);
	const rows = await sql.query(`select id, slug, title, summary, body, category, published_on, up_votes, down_votes
       from news where slug = $1`, [slug]);
	return rows[0] ? mapNews(rows[0]) : null;
});
var reactToNews_createServerFn_handler = createServerRpc({
	id: "17e8422741ea1652b5ccd2b235220917febfcdceef96254f34f1093b5c42bf88",
	name: "reactToNews",
	filename: "src/lib/campus.functions.ts"
}, (opts) => reactToNews.__executeServer(opts));
var reactToNews = createServerFn({ method: "POST" }).validator((input) => {
	if (!input || input.vote !== "up" && input.vote !== "down") throw new Error("Pick a reaction");
	if (typeof input.slug !== "string" || input.slug.length < 1 || input.slug.length > 80) throw new Error("Unknown article");
	return input;
}).handler(reactToNews_createServerFn_handler, async ({ data }) => {
	const column = data.vote === "up" ? "up_votes" : "down_votes";
	const sql = await sqlOrNull();
	if (!sql) {
		const item = SEED.find((entry) => entry.slug === data.slug);
		if (!item) return null;
		return {
			...item,
			upVotes: item.upVotes + (data.vote === "up" ? 1 : 0),
			downVotes: item.downVotes + (data.vote === "down" ? 1 : 0)
		};
	}
	await ensureNews(sql);
	const rows = await sql.query(`update news set ${column} = ${column} + 1 where slug = $1
       returning id, slug, title, summary, body, category, published_on, up_votes, down_votes`, [data.slug]);
	return rows[0] ? mapNews(rows[0]) : null;
});
var bumpCounter_createServerFn_handler = createServerRpc({
	id: "592c943636dc8963ad96462f52bc1a2e7799823e0c8f754d296cbafcb116874a",
	name: "bumpCounter",
	filename: "src/lib/campus.functions.ts"
}, (opts) => bumpCounter.__executeServer(opts));
var bumpCounter = createServerFn({ method: "POST" }).validator((key) => {
	if (key !== "preview_opens") throw new Error("Unknown counter");
	return key;
}).handler(bumpCounter_createServerFn_handler, async ({ data: key }) => {
	const sql = await sqlOrNull();
	if (!sql) return {
		key,
		value: 0
	};
	await sql.query(`insert into counters (key, value) values ($1, 1)
       on conflict (key) do update set value = counters.value + 1`, [key]);
	const rows = await sql.query(`select value from counters where key = $1`, [key]);
	return {
		key,
		value: Number(rows[0]?.value ?? 0)
	};
});
function clean(value, max) {
	return typeof value === "string" ? value.trim().slice(0, max) : "";
}
var sendContact_createServerFn_handler = createServerRpc({
	id: "7813c008ee1d0361f5962705a78949e15f103499d505498cdfd6c9ac159cede9",
	name: "sendContact",
	filename: "src/lib/campus.functions.ts"
}, (opts) => sendContact.__executeServer(opts));
var sendContact = createServerFn({ method: "POST" }).validator((input) => {
	if (!input || input.kind !== "contact" && input.kind !== "delete") throw new Error("Invalid form type.");
	const name = clean(input?.name, 80);
	const email = clean(input?.email, 120);
	const category = clean(input?.category, 40) || (input.kind === "delete" ? "Account" : "General");
	const subject = clean(input?.subject, 140) || (input.kind === "delete" ? "Account deletion request" : "");
	const message = clean(input?.message, 2e3);
	const website = clean(input?.website, 120);
	if (!name || !subject || !message) throw new Error("Name, subject, and message are required.");
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Enter a valid email.");
	return {
		name,
		email,
		category,
		subject,
		message,
		kind: input.kind,
		website
	};
}).middleware([authMiddleware]).handler(sendContact_createServerFn_handler, async ({ context, data }) => {
	if (data.website) return { ok: true };
	try {
		const { getSql } = await import("./db-DjJ78Sen.mjs").then((n) => n.t).then((n) => n.t);
		await (await getSql()).query(`insert into form_submissions
           (user_id, kind, name, email, subject, category, message)
         values ($1, $2, $3, $4, $5, $6, $7)`, [
			context.userId,
			data.kind,
			data.name,
			data.email,
			data.subject,
			data.category,
			data.message
		]);
	} catch (error) {
		console.error("[contact] failed to save form submission", error);
		throw new Error("Couldn't save your submission. Please try again.");
	}
	return { ok: true };
});
export { bumpCounter_createServerFn_handler, getNews_createServerFn_handler, listNews_createServerFn_handler, reactToNews_createServerFn_handler, sendContact_createServerFn_handler };
