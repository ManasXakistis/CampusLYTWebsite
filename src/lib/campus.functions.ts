import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/lib/auth/middleware";
import { fallbackNews, type NewsItem } from "@/lib/campus/seed";

type Sql = {
  <T = Record<string, unknown>>(strings: TemplateStringsArray, ...values: unknown[]): Promise<T[]>;
  query<T = Record<string, unknown>>(text: string, params?: unknown[]): Promise<T[]>;
};

const SEED = fallbackNews;

async function sqlOrNull(): Promise<Sql | null> {
  try {
    const { getSql } = await import("@/lib/db");
    return (await getSql()) as Sql;
  } catch (error) {
    console.error("[campus] database unavailable", error);
    return null;
  }
}

async function ensureNews(sql: Sql) {
  const existing = await sql<{ n: number }>`select count(*)::int as n from news`;
  const n = Number(existing[0]?.n ?? 0);
  if (n > 0) return;
  for (const item of SEED) {
    await sql.query(
      `insert into news (slug, title, summary, body, category, published_on, up_votes, down_votes)
       values ($1, $2, $3, $4, $5, $6, $7, $8)
       on conflict (slug) do nothing`,
      [
        item.slug,
        item.title,
        item.summary,
        item.body,
        item.category,
        item.publishedOn,
        item.upVotes,
        item.downVotes,
      ],
    );
  }
}

function mapNews(row: Record<string, unknown>): NewsItem {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    title: String(row.title),
    summary: String(row.summary),
    body: String(row.body),
    category: String(row.category),
    publishedOn: String(row.published_on).slice(0, 10),
    upVotes: Number(row.up_votes),
    downVotes: Number(row.down_votes),
  };
}

export const listNews = createServerFn({ method: "GET" }).handler(async () => {
  const sql = await sqlOrNull();
  if (!sql) return SEED;
  await ensureNews(sql);
  const rows = await sql<Record<string, unknown>>`
    select id, slug, title, summary, body, category, published_on, up_votes, down_votes
    from news
    order by published_on desc, id desc
  `;
  return rows.map(mapNews);
});

export const getNews = createServerFn({ method: "GET" })
  .validator((slug: string) => {
    if (typeof slug !== "string" || slug.length < 1 || slug.length > 80) {
      throw new Error("Unknown article");
    }
    return slug;
  })
  .handler(async ({ data: slug }) => {
    const sql = await sqlOrNull();
    if (!sql) return SEED.find((item) => item.slug === slug) ?? null;
    await ensureNews(sql);
    const rows = await sql.query<Record<string, unknown>>(
      `select id, slug, title, summary, body, category, published_on, up_votes, down_votes
       from news where slug = $1`,
      [slug],
    );
    return rows[0] ? mapNews(rows[0]) : null;
  });

export const reactToNews = createServerFn({ method: "POST" })
  .validator((input: { slug: string; vote: "up" | "down" }) => {
    if (!input || (input.vote !== "up" && input.vote !== "down")) {
      throw new Error("Pick a reaction");
    }
    if (typeof input.slug !== "string" || input.slug.length < 1 || input.slug.length > 80) {
      throw new Error("Unknown article");
    }
    return input;
  })
  .handler(async ({ data }) => {
    const column = data.vote === "up" ? "up_votes" : "down_votes";
    const sql = await sqlOrNull();
    if (!sql) {
      const item = SEED.find((entry) => entry.slug === data.slug);
      if (!item) return null;
      return {
        ...item,
        upVotes: item.upVotes + (data.vote === "up" ? 1 : 0),
        downVotes: item.downVotes + (data.vote === "down" ? 1 : 0),
      };
    }
    await ensureNews(sql);
    const rows = await sql.query<Record<string, unknown>>(
      `update news set ${column} = ${column} + 1 where slug = $1
       returning id, slug, title, summary, body, category, published_on, up_votes, down_votes`,
      [data.slug],
    );
    return rows[0] ? mapNews(rows[0]) : null;
  });

export const bumpCounter = createServerFn({ method: "POST" })
  .validator((key: string) => {
    if (key !== "preview_opens") {
      throw new Error("Unknown counter");
    }
    return key;
  })
  .handler(async ({ data: key }) => {
    const sql = await sqlOrNull();
    if (!sql) return { key, value: 0 };
    await sql.query(
      `insert into counters (key, value) values ($1, 1)
       on conflict (key) do update set value = counters.value + 1`,
      [key],
    );
    const rows = await sql.query<{ value: number }>(`select value from counters where key = $1`, [key]);
    return { key, value: Number(rows[0]?.value ?? 0) };
  });

type ContactInput = {
  name: string;
  email: string;
  category: string;
  subject: string;
  message: string;
  kind: "contact" | "delete";
  website: string;
};

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export const sendContact = createServerFn({ method: "POST" })
  .validator((input: ContactInput) => {
    if (!input || (input.kind !== "contact" && input.kind !== "delete")) {
      throw new Error("Invalid form type.");
    }
    const name = clean(input?.name, 80);
    const email = clean(input?.email, 120);
    const category = clean(input?.category, 40) || (input.kind === "delete" ? "Account" : "General");
    const subject = clean(input?.subject, 140) || (input.kind === "delete" ? "Account deletion request" : "");
    const message = clean(input?.message, 2000);
    const website = clean(input?.website, 120);
    if (!name || !subject || !message) throw new Error("Name, subject, and message are required.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Enter a valid email.");
    return { name, email, category, subject, message, kind: input.kind, website };
  })
  .middleware([authMiddleware])
  .handler(async ({ context, data }) => {
    // Honeypot: look successful but do not save.
    if (data.website) return { ok: true as const };
    try {
      const { getSql } = await import("@/lib/db");
      const sql = await getSql();
      await sql.query(
        `insert into form_submissions
           (user_id, kind, name, email, subject, category, message)
         values ($1, $2, $3, $4, $5, $6, $7)`,
        [context.userId, data.kind, data.name, data.email, data.subject, data.category, data.message],
      );
    } catch (error) {
      console.error("[contact] failed to save form submission", error);
      throw new Error("Couldn't save your submission. Please try again.");
    }
    return { ok: true as const };
  });
