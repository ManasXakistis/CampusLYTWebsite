import { useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { playStoreHref } from "@/lib/site-links";
import { SignedIn, SignedOut, UserButton } from "@/lib/auth/gates";

const LINKS = [
  { to: "/features", label: "Features" },
  { to: "/news", label: "News" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className={`font-display text-xl font-extrabold tracking-tight ${light ? "text-cream" : "text-ink"}`}>
      Campus<span className="text-violet">LYT</span>
    </span>
  );
}

export function StoreLink({
  className,
  wrapClassName = "w-full items-center sm:w-auto",
  children,
}: {
  className: string;
  wrapClassName?: string;
  children: ReactNode;
}) {
  const href = playStoreHref();
  const [missing, setMissing] = useState(false);

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className}>
        {children}
      </a>
    );
  }

  return (
    <span className={`flex flex-col gap-1 ${wrapClassName}`}>
      <button type="button" className={className} onClick={() => setMissing(true)}>
        {children}
      </button>
      {missing ? (
        <span className="max-w-xs text-xs font-semibold leading-snug opacity-80">
          No Play Store link yet. This does not install the app.
        </span>
      ) : null}
    </span>
  );
}

export function Nav() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy/95 text-cream backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <img src="/logo.png" alt="" className="size-9 rounded-xl object-contain" />
          <Wordmark light />
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`rounded-full px-3 py-2 text-sm font-semibold ${
                path.startsWith(link.to) ? "bg-white/10 text-cream" : "text-cream/75 hover:text-cream"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            to="/app"
            className="inline-flex h-11 items-center rounded-full bg-violet px-4 text-sm font-bold text-white"
          >
            Preview
          </Link>
          <div className="hidden sm:block">
            <AuthActions />
          </div>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-white/15 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-white/10 px-4 py-3 md:hidden" aria-label="Mobile">
          {LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="rounded-xl px-3 py-3 text-base font-semibold"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/app" className="rounded-xl px-3 py-3 text-base font-semibold" onClick={() => setOpen(false)}>
            Preview
          </Link>
          <div className="px-3 py-3">
            <AuthActions />
          </div>
        </nav>
      )}
    </header>
  );
}

function AuthActions() {
  return (
    <>
      <SignedOut>
        <Link to="/login" className="rounded-full border border-white/20 px-4 py-2 text-sm font-bold text-cream">
          Sign in
        </Link>
      </SignedOut>
      <SignedIn>
        <UserButton />
      </SignedIn>
    </>
  );
}

export function Footer() {
  const links = [
    ["/", "Home"],
    ["/features", "Features"],
    ["/about", "About"],
    ["/news", "Campus news"],
    ["/contact", "Contact"],
    ["/privacy", "Privacy"],
    ["/terms", "Terms"],
    ["/community-guidelines", "Guidelines"],
    ["/delete-account", "Delete account"],
  ] as const;

  return (
    <footer className="bg-navy text-cream">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-[1.4fr_1fr]">
        <div>
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="" className="size-10 object-contain" />
            <Wordmark light />
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/70">
            Your campus. Your network. Built for VIT Bhopal students — discover people, talk without the noise,
            and stay on the noticeboard that actually updates.
          </p>
          <p className="mt-4 text-sm text-cream/70">
            <a className="font-semibold text-marker" href="mailto:campuslyt@gmail.com">
              campuslyt@gmail.com
            </a>
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-2 text-sm">
          {links.map(([to, label]) => (
            <li key={to}>
              <Link to={to} className="inline-flex min-h-11 items-center text-cream/80 hover:text-cream">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-cream/50">
        Made for VIT Bhopal students. CampusLYT does not sell personal information or chat content.
      </div>
    </footer>
  );
}

export function Site({ children }: { children: ReactNode }) {
  return (
    <>
      <Nav />
      <main>{children}</main>
      <Footer />
    </>
  );
}

export function PageHero({
  kicker,
  title,
  lede,
}: {
  kicker: string;
  title: string;
  lede: string;
}) {
  return (
    <section className="bg-navy text-cream">
      <div className="mx-auto max-w-3xl px-4 py-14">
        <p className="font-hand text-2xl text-marker">{kicker}</p>
        <h1 className="mt-2 text-4xl font-extrabold leading-tight md:text-5xl">{title}</h1>
        <p className="mt-4 text-base leading-relaxed text-cream/75">{lede}</p>
      </div>
    </section>
  );
}
