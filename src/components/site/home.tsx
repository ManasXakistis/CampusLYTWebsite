import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  GraduationCap,
  IdCard,
  MessageCircle,
  Newspaper,
  Share2,
  Shield,
  Users,
  UsersRound,
} from "lucide-react";
import type { NewsItem } from "@/lib/campus/seed";
import { StoreLink } from "@/components/site/chrome";
import { playStoreHref } from "@/lib/site-links";

const problems = [
  ["Finding the right people", "Your batch is huge. Branch, hometown, and clubs shouldn’t be guesswork."],
  ["Meeting seniors", "The person who already solved your problem is one floor away."],
  ["Connecting with alumni", "Alumni want to help. There just isn’t a campus-native way to reach them."],
  ["Discovering communities", "Clubs exist. Finding them still happens by word of mouth."],
  ["Staying updated", "News lives across ten chats, three boards, and one forgotten page."],
  ["Organized conversation", "What matters gets buried in a group that never stops buzzing."],
];

const features = [
  { title: "Discover people", text: "Filter by club, branch, batch, state, and city.", icon: Users },
  { title: "Anonymous or direct", text: "Connect quietly first, or with your name from the start.", icon: MessageCircle },
  { title: "Seniors & alumni", text: "Ask someone who has already done the course, club, or internship.", icon: GraduationCap },
  { title: "Smart profiles", text: "Branch, year, bio, clubs, company, and a shareable link.", icon: IdCard },
  { title: "Groups that stay put", text: "Public, private, and official club groups with roles and invite links.", icon: UsersRound },
  { title: "Campus news", text: "Published stories with reactions — not a screenshot in a chat.", icon: Newspaper },
  { title: "Profile sharing", text: "One link, with a preview that works outside campus too.", icon: Share2 },
  { title: "Privacy controls", text: "Block, report, hide from Explore, and a recovery email.", icon: Shield },
];

const steps = [
  ["01", "Verify with VIT email", "Sign in with your VIT Bhopal Google account. Add a recovery email if you want a backup."],
  ["02", "Discover your campus", "Swipe or search. Filter by branch, year, club, or city."],
  ["03", "Talk, join, stay current", "Direct chats, groups, confessions, and the news desk — one app."],
];

const quotes = [
  ["I found my project team in a community. That would have taken a semester otherwise.", "Ananya R.", "Final year, Computer Science"],
  ["Messaged a senior about internships. That chat turned into a referral.", "Rohit K.", "Second year, Mechanical"],
  ["One place for juniors who actually want advice, not a broadcast group.", "Meera S.", "Alumna, 2022"],
];

const shots = [
  ["/media/Explore.jpeg", "Explore"],
  ["/media/Profile.jpg", "Profile"],
  ["/media/Chat.jpg", "Chat"],
  ["/media/News (2).jpg", "News"],
];

export function HomePage({ news }: { news: NewsItem[] }) {
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-cream">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "42px 42px",
          }}
        />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 pb-6 pt-16 text-center md:pt-24">
          <img src="/logo.png" alt="CampusLYT logo" className="size-24 rounded-3xl object-contain" />
          <h1 className="mt-6 text-5xl font-extrabold md:text-7xl">
            Campus<span className="text-violet">LYT</span>
          </h1>
          <p className="mt-3 text-lg text-cream/80">Enjoy your life</p>
          <p className="text-lg text-cream/90">Stay anonymous. Find your vibe.</p>
          <span className="mt-4 h-1 w-12 rounded-full bg-violet" />
          <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/70">
            Your campus. Your network. Students, seniors, alumni, clubs, and the noticeboard — exclusive to VIT
            Bhopal.
          </p>
          <div className="mt-8 flex w-full max-w-3xl flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
            <Link
              to="/app"
              className="inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-violet px-6 text-base font-bold text-white sm:w-auto"
            >
              Explore preview <ArrowRight className="size-4" />
            </Link>
            {/*<Link
              to="/app"
              className="inline-flex h-12 w-full items-center justify-center whitespace-nowrap rounded-full border border-white/30 px-6 text-base font-bold sm:w-auto"
            >
              Open preview
            </Link>*/}
            {/*<StoreLink className="inline-flex h-12 w-full items-center justify-center whitespace-nowrap rounded-full border border-white/30 px-6 text-base font-bold sm:w-auto">
              Google Play
            </StoreLink>*/}
            <StoreLink className="inline-flex h-12 w-full items-center justify-center whitespace-nowrap rounded-full border border-white/30 px-6 text-base font-bold sm:w-auto">
              Get the app
            </StoreLink>
          </div>
          {/*<p className="mt-4 max-w-lg text-sm leading-relaxed text-cream/70">
            {playStoreHref()
              ? "Explore preview and Open preview are a demo. Google Play and Get the app open the Android listing."
              : "Explore preview and Open preview are a demo. Google Play and Get the app are not live yet."}
          </p>*/}
          <p className="mt-5 flex items-center gap-2 text-sm text-cream/70">
            <span className="size-2 rounded-sm bg-good" /> Exclusive to VIT Bhopal students
          </p>
        </div>
        <svg className="wave text-cream" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
          <path
            fill="currentColor"
            d="M0 40c120 30 240 50 420 40 180-10 260-50 460-46 180 4 280 40 400 36 80-3 130-16 160-24V90H0Z"
          />
          <path fill="#6a4df0" opacity="0.35" d="M0 62c180 20 320 28 520 10 220-20 360-8 560 6 160 12 260 8 360-4v16H0Z" />
        </svg>
      </section>

      <div className="overflow-hidden bg-ink py-3 text-cream">
        <div className="ticker font-display text-lg font-bold">
          {Array.from({ length: 2 }).map((_, copy) => (
            <div key={copy} className="flex gap-8 pr-8">
              {["Discover people", "Anonymous chats", "Official clubs", "Campus news", "Confessions", "Seniors & alumni", "Group invites", "Identity reveal"].map(
                (item) => (
                  <span key={`${copy}-${item}`} className="flex items-center gap-8">
                    {item}
                    <span className="text-marker">·</span>
                  </span>
                ),
              )}
            </div>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-4 py-16" id="inside">
        <p className="font-hand text-3xl text-violet-deep">The gap</p>
        <h2 className="mt-1 max-w-3xl text-3xl font-extrabold leading-tight md:text-4xl">
          Campus life is more connected than ever. So why does everyone still feel disconnected?
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map(([title, text], index) => (
            <article
              key={title}
              className={`rounded-2xl border-2 border-ink bg-paper p-5 shadow-[4px_4px_0_#16132b] ${
                index % 3 === 1 ? "bg-marker/70" : ""
              }`}
            >
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <p className="font-hand text-3xl text-violet-deep">Inside the app</p>
          <h2 className="mt-1 text-3xl font-extrabold md:text-4xl">Built for how this campus actually works</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ title, text, icon: Icon }) => (
              <article key={title} className="rounded-2xl border border-line bg-cream p-4">
                <Icon className="size-5 text-violet-deep" />
                <h3 className="mt-3 text-lg font-bold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
              </article>
            ))}
          </div>
          <Link to="/features" className="mt-6 inline-flex items-center gap-2 font-bold text-violet-deep">
            All features <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="font-hand text-3xl text-violet-deep">On your phone</p>
            <h2 className="mt-1 text-3xl font-extrabold">The same screens. Now in the browser.</h2>
          </div>
          {/*<Link to="/app" className="hidden h-11 items-center rounded-full bg-violet px-4 text-sm font-bold text-white sm:inline-flex">
            Preview
          </Link>*/}
        </div>
        <div className="mt-6 flex gap-4 overflow-x-auto pb-2">
          {shots.map(([src, label]) => (
            <figure key={label} className="w-44 shrink-0">
              <img src={src} alt={`${label} screen in CampusLYT`} className="h-80 w-full rounded-3xl border border-line object-cover object-top shadow-md" />
              <figcaption className="mt-2 text-center text-sm font-semibold">{label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="bg-navy text-cream">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-3">
          {steps.map(([n, title, text]) => (
            <article key={n}>
              <p className="font-hand text-4xl text-marker">{n}</p>
              <h3 className="mt-2 text-2xl font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/70">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="font-hand text-3xl text-violet-deep">Campus desk</p>
            <h2 className="mt-1 text-3xl font-extrabold">News that isn’t stuck in a chat</h2>
          </div>
          <Link to="/news" className="font-bold text-violet-deep">
            All stories
          </Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {news.map((item) => (
            <Link
              key={item.slug}
              to="/news/$slug"
              params={{ slug: item.slug }}
              className="flex flex-col rounded-2xl border border-line bg-paper p-5 hover:-translate-y-0.5"
            >
              <p className="text-xs font-bold uppercase tracking-wide text-violet-deep">{item.category}</p>
              <h3 className="mt-2 text-lg font-bold leading-snug">{item.title}</h3>
              <p className="mt-2 flex-1 text-sm text-muted">{item.summary}</p>
              <p className="mt-4 text-xs text-muted">
                {item.upVotes} up · {item.downVotes} down
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 py-16 md:grid-cols-3">
          {quotes.map(([quote, name, role]) => (
            <blockquote key={name} className="rounded-2xl border-2 border-ink bg-cream p-5 shadow-[4px_4px_0_#16132b]">
              <p className="text-base leading-relaxed">“{quote}”</p>
              <footer className="mt-4 text-sm">
                <span className="font-bold">{name}</span>
                <span className="block text-muted">{role}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid items-center gap-8 overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#efe9ff] to-[#f7f4ee] p-6 md:grid-cols-2 md:p-10">
          <div>
            <p className="text-sm font-bold text-violet-deep">CampusLYT</p>
            <h2 className="mt-2 text-4xl font-extrabold leading-tight">Every batch. Every branch. One app.</h2>
            <p className="mt-3 max-w-md text-muted">
              Look around in the browser preview, or get the Android app when the Play Store link is live.
            </p>
            <StoreLink
              wrapClassName="items-start"
              className="mt-6 inline-flex h-12 items-center rounded-full bg-violet px-6 font-bold text-white"
            >
              Google Play
            </StoreLink>
            <p className="mt-3 text-sm text-muted">
              {playStoreHref()
                ? "Made for VIT Bhopal students."
                : "Made for VIT Bhopal students. The Play Store listing is not linked yet."}
            </p>
          </div>
          <img src="/media/poster.jpg" alt="CampusLYT poster: Every batch. Every branch. One app." className="mx-auto w-full max-w-sm rounded-3xl border border-line object-cover" />
        </div>
      </section>
    </>
  );
}
