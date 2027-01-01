import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Bell,
  Calendar,
  ChevronRight,
  Cloud,
  Copy,
  Image as ImageIcon,
  Lock,
  MessageCircle,
  Mic,
  Plus,
  Search,
  Send,
  Settings,
  Share2,
  SlidersHorizontal,
  Star,
  Users,
  Volume2,
} from "lucide-react";
import { bumpCounter, listNews, reactToNews } from "@/lib/campus.functions";
import {
  branches,
  clubs,
  inviteTemplates,
  me,
  starterConfessions,
  starterThreads,
  studentById,
  students,
  years,
  type Confession,
  type NewsItem,
  type Student,
  type Thread,
} from "@/lib/campus/seed";

type Screen =
  | "splash"
  | "restore"
  | "chats"
  | "explore"
  | "groups"
  | "thread"
  | "groupInfo"
  | "search"
  | "profile"
  | "notifications"
  | "theme"
  | "backup"
  | "email"
  | "events"
  | "confessions"
  | "news"
  | "article"
  | "invite";

type Filters = {
  club: string;
  branch: string;
  year: string;
  state: string;
  city: string;
};

const emptyFilters: Filters = { club: "All", branch: "All", year: "All", state: "All", city: "All" };

const bubbleColors: Record<string, string> = {
  default: "#7c5cff",
  midnight: "#3d2a55",
  ocean: "#0f4c6e",
  forest: "#1c4d34",
  sunset: "#7a4324",
};

export function CampusApp() {
  const [screen, setScreen] = useState<Screen>("splash");
  const [threads, setThreads] = useState<Thread[]>(starterThreads);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [chatFilter, setChatFilter] = useState("All");
  const [groupFilter, setGroupFilter] = useState("All");
  const [exploreMode, setExploreMode] = useState<"cards" | "grid">("cards");
  const [cardIndex, setCardIndex] = useState(0);
  const [connections, setConnections] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const [query, setQuery] = useState("");
  const [searchBy, setSearchBy] = useState<"Name" | "Company" | "Reg No" | "Groups">("Name");
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [draftFilters, setDraftFilters] = useState<Filters>(emptyFilters);
  const [showFilters, setShowFilters] = useState(false);
  const [dark, setDark] = useState(false);
  const [visible, setVisible] = useState(true);
  const [notifs, setNotifs] = useState({
    messages: true,
    connections: true,
    news: true,
    highlights: true,
    sound: true,
    haptics: true,
  });
  const [bubble, setBubble] = useState("default");
  const [textSize, setTextSize] = useState(15);
  const [altEmail, setAltEmail] = useState("");
  const [emailDraft, setEmailDraft] = useState("");
  const [invitesLeft, setInvitesLeft] = useState(4);
  const [inviteEmail, setInviteEmail] = useState("");
  const [invitePick, setInvitePick] = useState(0);
  const [notice, setNotice] = useState("");
  const [confessions, setConfessions] = useState<Confession[]>(starterConfessions);
  const [confessionText, setConfessionText] = useState("");
  const [news, setNews] = useState<NewsItem[]>([]);
  const [articleSlug, setArticleSlug] = useState<string | null>(null);
  const [votes, setVotes] = useState<Record<string, "up" | "down">>({});
  const [backedUp, setBackedUp] = useState(false);

  useEffect(() => {
    listNews()
      .then(setNews)
      .catch(() => setNews([]));
  }, []);

  const active = threads.find((thread) => thread.id === activeId) ?? null;
  const article = news.find((item) => item.slug === articleSlug) ?? null;

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      if (!visible && student.id === "me") return false;
      if (filters.club !== "All" && !student.clubs.includes(filters.club)) return false;
      if (filters.branch !== "All" && student.branch !== filters.branch) return false;
      if (filters.year !== "All" && student.year !== filters.year) return false;
      if (filters.state !== "All" && student.state !== filters.state) return false;
      if (filters.city !== "All" && student.city !== filters.city) return false;
      const q = query.trim().toLowerCase();
      if (!q || screen !== "search") return true;
      if (searchBy === "Name") return student.name.toLowerCase().includes(q);
      if (searchBy === "Company") return student.company.toLowerCase().includes(q);
      if (searchBy === "Reg No") return student.reg.toLowerCase().includes(q);
      return false;
    });
  }, [filters, query, screen, searchBy, visible]);

  const chatThreads = threads.filter((thread) => {
    if (thread.kind !== "direct") return false;
    if (chatFilter === "Archived") return !!thread.archived;
    if (chatFilter === "Unread") return (thread.unread ?? 0) > 0;
    if (chatFilter === "Anonymous") return !!thread.anonymous;
    return !thread.archived;
  });

  const groupThreads = threads.filter((thread) => {
    if (thread.kind !== "group") return false;
    if (groupFilter === "All") return !thread.archived;
    if (groupFilter === "Archived") return !!thread.archived;
    if (groupFilter === "Official") return thread.visibility === "official";
    if (groupFilter === "Private") return thread.visibility === "private";
    if (groupFilter === "Public") return thread.visibility === "public";
    return true;
  });

  function flash(message: string) {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2400);
  }

  function openThread(id: string) {
    setActiveId(id);
    setThreads((list) => list.map((thread) => (thread.id === id ? { ...thread, unread: 0 } : thread)));
    setScreen("thread");
  }

  function connect(student: Student, anonymous: boolean) {
    setConnections((ids) => (ids.includes(student.id) ? ids : [...ids, student.id]));
    const id = `dm-${student.id}`;
    setThreads((list) => {
      if (list.some((thread) => thread.id === id)) return list;
      return [
        {
          id,
          title: anonymous ? `Hidden · ${student.initials}` : student.name,
          kind: "direct",
          anonymous,
          preview: anonymous ? "You started an anonymous chat" : "Say hello",
          messages: anonymous
            ? [
                {
                  id: crypto.randomUUID(),
                  from: "me",
                  text: "Hey — reaching out anonymously. Fine to talk here first?",
                  time: "now",
                },
              ]
            : [],
        },
        ...list,
      ];
    });
    setCardIndex((index) => index + 1);
    flash(anonymous ? `Anonymous chat opened with ${student.name}` : `Connected with ${student.name}`);
    if (!anonymous) openThread(id);
  }

  function sendMessage() {
    if (!active || !draft.trim()) return;
    const text = draft.trim();
    setThreads((list) =>
      list.map((thread) =>
        thread.id === active.id
          ? {
              ...thread,
              preview: `You: ${text}`,
              messages: [...thread.messages, { id: crypto.randomUUID(), from: "me", text, time: "now" }],
            }
          : thread,
      ),
    );
    setDraft("");
  }

  async function vote(slug: string, direction: "up" | "down") {
    if (votes[slug]) return;
    setVotes((current) => ({ ...current, [slug]: direction }));
    const updated = await reactToNews({ data: { slug, vote: direction } });
    if (updated) {
      setNews((items) => items.map((item) => (item.slug === slug ? updated : item)));
    }
  }

  const card = filteredStudents[cardIndex % Math.max(filteredStudents.length, 1)];
  const showTabs = screen === "chats" || screen === "explore" || screen === "groups";

  return (
    <div className="min-h-dvh bg-navy lg:grid lg:place-items-center lg:p-6">
      <div
        className={`lyt-app relative mx-auto flex h-dvh w-full max-w-[440px] flex-col lg:h-[min(920px,calc(100dvh-3rem))] lg:overflow-hidden lg:rounded-[2rem] lg:ring-1 lg:ring-white/15 ${
          dark ? "lyt-dark" : ""
        }`}
        style={{ ["--lyt-mine" as string]: bubbleColors[bubble] }}
      >
        {notice && (
          <p className="absolute left-1/2 top-3 z-20 w-[min(20rem,calc(100%-2rem))] -translate-x-1/2 rounded-full bg-ink px-4 py-2 text-center text-sm text-cream shadow-lg">
            {notice}
          </p>
        )}

        {screen === "splash" && (
          <Splash
            onEnter={() => {
              setScreen("restore");
              bumpCounter({ data: "preview_opens" }).catch(() => undefined);
            }}
          />
        )}

        {screen === "restore" && (
          <Restore
            onRestore={() => {
              setThreads(starterThreads);
              setBackedUp(true);
              setScreen("chats");
            }}
            onFresh={() => {
              setThreads([]);
              setScreen("chats");
            }}
          />
        )}

        {showTabs && (
          <>
            <AppHeader
              onSearch={() => setScreen("search")}
              onEvents={() => setScreen("events")}
              onProfile={() => setScreen("profile")}
            />
            <div className="flex gap-2 overflow-x-auto px-4 py-3">
              {(screen === "groups"
                ? ["All", "Official", "Archived", "Private", "Public"]
                : ["All", "Archived", "Unread", "Anonymous"]
              ).map((chip) => {
                const on = (screen === "groups" ? groupFilter : chatFilter) === chip;
                return (
                  <button
                    key={chip}
                    type="button"
                    className="lyt-chip"
                    data-on={on}
                    onClick={() => (screen === "groups" ? setGroupFilter(chip) : setChatFilter(chip))}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto">
              {screen === "chats" && (
                <ChatList
                  threads={chatThreads}
                  onOpen={openThread}
                  onSearch={() => setScreen("search")}
                />
              )}
              {screen === "explore" && (
                <Explore
                  mode={exploreMode}
                  setMode={setExploreMode}
                  card={filteredStudents.length ? card : undefined}
                  people={filteredStudents}
                  onSkip={() => setCardIndex((index) => index + 1)}
                  onConnect={connect}
                  onOpenFilters={() => {
                    setDraftFilters(filters);
                    setShowFilters(true);
                  }}
                />
              )}
              {screen === "groups" && (
                <GroupList
                  threads={groupThreads}
                  onOpen={openThread}
                  onCreate={() => {
                    const id = crypto.randomUUID();
                    setThreads((list) => [
                      {
                        id,
                        title: "New group",
                        kind: "group",
                        visibility: "private",
                        members: ["me"],
                        description: "Private group. Add a description from group info.",
                        invite: id.slice(0, 12),
                        creator: "You",
                        preview: "Group created",
                        messages: [],
                      },
                      ...list,
                    ]);
                    setActiveId(id);
                    setScreen("groupInfo");
                  }}
                />
              )}
            </div>
            <BottomNav screen={screen} setScreen={setScreen} />
          </>
        )}

        {screen === "thread" && active && (
          <ThreadView
            thread={active}
            draft={draft}
            setDraft={setDraft}
            textSize={textSize}
            onBack={() => setScreen(active.kind === "group" ? "groups" : "chats")}
            onInfo={() => setScreen("groupInfo")}
            onSend={sendMessage}
          />
        )}

        {screen === "groupInfo" && active && (
          <GroupInfo
            thread={active}
            onBack={() => setScreen("thread")}
            onMedia={() => flash("Shared photos and voice notes show up here in the mobile app.")}
            onLeave={() => {
              setThreads((list) => list.filter((thread) => thread.id !== active.id));
              setScreen("groups");
            }}
            onCopy={() => {
              navigator.clipboard?.writeText(active.invite ?? "").catch(() => undefined);
              flash("Invite link copied");
            }}
          />
        )}

        {screen === "search" && (
          <SearchView
            query={query}
            setQuery={setQuery}
            searchBy={searchBy}
            setSearchBy={setSearchBy}
            people={filteredStudents}
            groups={threads.filter((thread) => thread.kind === "group" && thread.title.toLowerCase().includes(query.toLowerCase()))}
            onBack={() => setScreen("explore")}
            onOpenFilters={() => {
              setDraftFilters(filters);
              setShowFilters(true);
            }}
            onPerson={(student) => connect(student, false)}
            onGroup={openThread}
          />
        )}

        {screen === "profile" && (
          <Profile
            dark={dark}
            setDark={setDark}
            visible={visible}
            setVisible={setVisible}
            altEmail={altEmail}
            onBack={() => setScreen("chats")}
            go={setScreen}
          />
        )}

        {screen === "notifications" && (
          <Notifications
            notifs={notifs}
            toggle={(key) => setNotifs((current) => ({ ...current, [key]: !current[key] }))}
            onBack={() => setScreen("profile")}
          />
        )}

        {screen === "theme" && (
          <ChatTheme
            bubble={bubble}
            setBubble={setBubble}
            textSize={textSize}
            setTextSize={setTextSize}
            onBack={() => setScreen("profile")}
          />
        )}

        {screen === "backup" && (
          <Backup
            backedUp={backedUp}
            messages={threads.reduce((sum, thread) => sum + thread.messages.length, 0)}
            groups={threads.filter((thread) => thread.kind === "group").length}
            onBack={() => setScreen("profile")}
            onBackup={() => {
              setBackedUp(true);
              flash("Preview backup saved on this device");
            }}
          />
        )}

        {screen === "email" && (
          <AltEmail
            emailDraft={emailDraft}
            setEmailDraft={setEmailDraft}
            onBack={() => setScreen("profile")}
            onSave={() => {
              if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailDraft)) {
                flash("Enter a valid personal email");
                return;
              }
              setAltEmail(emailDraft);
              setScreen("profile");
              flash("Recovery email saved on this device");
            }}
          />
        )}

        {screen === "events" && <Events onBack={() => setScreen("chats")} onConfessions={() => setScreen("confessions")} />}

        {screen === "confessions" && (
          <Confessions
            posts={confessions}
            text={confessionText}
            setText={setConfessionText}
            onBack={() => setScreen("events")}
            onPost={() => {
              if (!confessionText.trim()) return;
              setConfessions((list) => [
                { id: crypto.randomUUID(), alias: "Quiet Comet", text: confessionText.trim(), replies: [] },
                ...list,
              ]);
              setConfessionText("");
              flash("Posted with today’s alias on this device");
            }}
          />
        )}

        {screen === "news" && (
          <NewsList
            items={news}
            onBack={() => setScreen("chats")}
            onOpen={(slug) => {
              setArticleSlug(slug);
              setScreen("article");
            }}
          />
        )}

        {screen === "article" && article && (
          <Article
            item={article}
            vote={votes[article.slug]}
            onVote={(direction) => vote(article.slug, direction)}
            onBack={() => setScreen("news")}
          />
        )}

        {screen === "invite" && (
          <Invite
            left={invitesLeft}
            email={inviteEmail}
            setEmail={setInviteEmail}
            pick={invitePick}
            setPick={setInvitePick}
            onBack={() => setScreen("profile")}
            onSend={() => {
              if (!inviteEmail.toLowerCase().endsWith("@vitbhopal.ac.in")) {
                flash("Use a VIT Bhopal email");
                return;
              }
              if (invitesLeft <= 0) {
                flash("Daily invite limit reached");
                return;
              }
              setInvitesLeft((n) => n - 1);
              setInviteEmail("");
              setScreen("profile");
              flash("Invite kept in this preview — the app sends it");
            }}
          />
        )}

        {showFilters && (
          <FilterSheet
            value={draftFilters}
            setValue={setDraftFilters}
            onClose={() => setShowFilters(false)}
            onApply={() => {
              setFilters(draftFilters);
              setCardIndex(0);
              setShowFilters(false);
            }}
          />
        )}

        <Link to="/" className="sr-only">
          Back to website
        </Link>
      </div>
    </div>
  );
}

function Splash({ onEnter }: { onEnter: () => void }) {
  return (
    <div className="relative flex h-full flex-col items-center justify-center bg-navy px-6 text-center text-cream">
      <Link to="/" className="absolute left-4 top-4 text-sm font-semibold text-cream/70">
        Website
      </Link>
      <span className="grid size-24 place-items-center rounded-full border border-violet/70">
        <Star className="size-10 fill-violet text-violet" />
      </span>
      <h1 className="mt-6 font-display text-4xl font-extrabold">
        Campus<span className="text-violet">LYT</span>
      </h1>
      <p className="mt-3 text-cream/80">Enjoy your life</p>
      <p>Stay anonymous. Find your vibe.</p>
      <span className="mt-4 h-1 w-10 rounded-full bg-violet" />
      <button type="button" onClick={onEnter} className="mt-8 flex h-12 w-full max-w-sm items-center justify-center gap-2 rounded-2xl bg-violet text-base font-bold text-white">
        Sign in with VIT Email
      </button>
      <p className="mt-4 flex items-center gap-2 text-sm text-cream/70">
        <span className="size-2 rounded-sm bg-good" /> Exclusive to VIT Bhopal students
      </p>
      <p className="mt-6 max-w-xs text-xs leading-relaxed text-cream/50">
        Web preview. The mobile app verifies your @vitbhopal.ac.in Google account. Chats here stay on this device. News reactions are live.
      </p>
      <svg className="absolute inset-x-0 bottom-0 h-28 w-full text-violet" viewBox="0 0 400 90" preserveAspectRatio="none" aria-hidden="true">
        <path fill="currentColor" opacity="0.35" d="M0 40c60 30 120 40 200 20s140-10 200 10v20H0Z" />
        <path fill="currentColor" opacity="0.55" d="M0 58c80 20 140 24 220 8s120 0 180 12v12H0Z" />
      </svg>
    </div>
  );
}

function Restore({ onRestore, onFresh }: { onRestore: () => void; onFresh: () => void }) {
  return (
    <div className="flex h-full flex-col items-center justify-center bg-navy px-6 text-center text-cream">
      <Cloud className="size-12 text-marker" />
      <h2 className="mt-4 font-display text-3xl font-extrabold">Backup Found!</h2>
      <p className="mt-3 text-sm text-cream/70">Last backed up: Dec 14, 2026 at 10:25 pm</p>
      <p className="text-sm text-cream/70">Total size: 4.4 MB (76 media files)</p>
      <p className="mt-2 text-sm font-semibold text-violet">1385 messages · 43 group messages · 3 groups</p>
      <button type="button" onClick={onRestore} className="mt-6 h-12 w-full max-w-sm rounded-full bg-violet font-bold text-white">
        Restore Chats
      </button>
      <button type="button" onClick={onFresh} className="mt-3 h-12 w-full max-w-sm rounded-full border border-white/30 font-bold">
        Start Fresh
      </button>
    </div>
  );
}

function AppHeader({
  onSearch,
  onEvents,
  onProfile,
}: {
  onSearch: () => void;
  onEvents: () => void;
  onProfile: () => void;
}) {
  return (
    <header className="flex items-center gap-3 border-b border-[var(--lyt-line)] px-4 py-3">
      <button type="button" onClick={onProfile} className="grid size-10 place-items-center rounded-full bg-violet font-bold text-white" aria-label="My profile">
        Y
      </button>
      <p className="flex-1 font-display text-xl font-extrabold">
        Campus<span className="text-violet">LYT</span>
      </p>
      <button type="button" onClick={onSearch} className="grid size-11 place-items-center" aria-label="Search">
        <Search className="size-5" />
      </button>
      <button type="button" onClick={onEvents} className="grid size-11 place-items-center" aria-label="Events">
        <Calendar className="size-5" />
      </button>
    </header>
  );
}

function BottomNav({ screen, setScreen }: { screen: Screen; setScreen: (s: Screen) => void }) {
  const items: { id: Screen; label: string; icon: typeof MessageCircle }[] = [
    { id: "chats", label: "Chats", icon: MessageCircle },
    { id: "explore", label: "Explore", icon: Search },
    { id: "groups", label: "Groups", icon: Users },
  ];
  return (
    <nav className="grid grid-cols-3 border-t border-[var(--lyt-line)] bg-[var(--lyt-card)] px-2 py-2">
      {items.map((item) => {
        const on = screen === item.id;
        const Icon = item.icon;
        return (
          <button key={item.id} type="button" onClick={() => setScreen(item.id)} className="grid justify-items-center gap-1 py-1 text-xs font-semibold">
            <span className={`grid size-9 place-items-center rounded-full ${on ? "bg-[#ece6ff] text-violet-deep" : ""}`}>
              <Icon className="size-5" />
            </span>
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}

function ChatList({
  threads,
  onOpen,
  onSearch,
}: {
  threads: Thread[];
  onOpen: (id: string) => void;
  onSearch: () => void;
}) {
  if (!threads.length) {
    return (
      <div className="grid h-full place-items-center px-8 text-center">
        <div>
          <h2 className="font-display text-2xl font-extrabold">No connections yet</h2>
          <p className="mt-2 text-sm text-[var(--lyt-muted)]">
            Tap the search icon to find someone at VIT Bhopal and make a connection.
          </p>
          <button type="button" onClick={onSearch} className="mt-5 inline-flex h-12 items-center gap-2 rounded-full bg-violet px-5 font-bold text-white">
            <Search className="size-4" /> Start Searching
          </button>
        </div>
      </div>
    );
  }
  return (
    <ul>
      {threads.map((thread) => (
        <li key={thread.id}>
          <button type="button" onClick={() => onOpen(thread.id)} className="flex w-full items-center gap-3 px-4 py-3 text-left">
            <Avatar name={thread.title} />
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-1 font-bold">
                {thread.title}
                {thread.anonymous && <Lock className="size-3.5 text-[var(--lyt-muted)]" />}
              </span>
              <span className="block truncate text-sm text-[var(--lyt-muted)]">{thread.preview}</span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

function GroupList({
  threads,
  onOpen,
  onCreate,
}: {
  threads: Thread[];
  onOpen: (id: string) => void;
  onCreate: () => void;
}) {
  return (
    <div className="relative min-h-full">
      <ul>
        {threads.map((thread) => (
          <li key={thread.id}>
            <button type="button" onClick={() => onOpen(thread.id)} className="flex w-full items-center gap-3 px-4 py-3 text-left">
              <Avatar name={thread.title} />
              <span className="min-w-0">
                <span className="flex items-center gap-1 font-bold">
                  {thread.title}
                  {thread.visibility === "public" ? <Users className="size-3.5 text-[var(--lyt-muted)]" /> : <Lock className="size-3.5" />}
                </span>
                <span className="block truncate text-sm text-[var(--lyt-muted)]">{thread.preview}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {!threads.length && <p className="px-6 py-16 text-center text-sm text-[var(--lyt-muted)]">No groups in this filter.</p>}
      <button type="button" onClick={onCreate} className="absolute bottom-4 right-4 grid size-14 place-items-center rounded-full bg-violet text-white shadow-lg" aria-label="New group">
        <Plus />
      </button>
    </div>
  );
}

function Explore({
  mode,
  setMode,
  card,
  people,
  onSkip,
  onConnect,
  onOpenFilters,
}: {
  mode: "cards" | "grid";
  setMode: (mode: "cards" | "grid") => void;
  card?: Student;
  people: Student[];
  onSkip: () => void;
  onConnect: (student: Student, anonymous: boolean) => void;
  onOpenFilters: () => void;
}) {
  return (
    <div className="px-4 pb-6">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex gap-2">
          {(["cards", "grid"] as const).map((item) => (
            <button key={item} type="button" className="lyt-chip capitalize" data-on={mode === item} onClick={() => setMode(item)}>
              {item}
            </button>
          ))}
        </div>
        <button type="button" onClick={onOpenFilters} className="grid size-11 place-items-center rounded-full border border-[var(--lyt-line)]" aria-label="Filters">
          <SlidersHorizontal className="size-4" />
        </button>
      </div>
      {mode === "cards" && card && (
        <article className="lyt-card p-5">
          <Avatar name={card.name} large />
          <h2 className="mt-4 font-display text-2xl font-extrabold">{card.name}</h2>
          <p className="text-sm text-[var(--lyt-muted)]">
            {card.reg} · {card.branch}
          </p>
          <p className="mt-3 text-sm leading-relaxed">{card.bio}</p>
          <p className="mt-3 text-sm text-[var(--lyt-muted)]">
            {card.city}, {card.state} · {card.year}
            {card.company ? ` · ${card.company}` : ""}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {card.clubs.map((club) => (
              <span key={club} className="lyt-chip">
                {club}
              </span>
            ))}
          </div>
          <div className="mt-5 grid grid-cols-2 gap-2">
            <button type="button" onClick={onSkip} className="h-11 rounded-full border border-[var(--lyt-line)] font-bold">
              Skip
            </button>
            <button type="button" onClick={() => onConnect(card, true)} className="h-11 rounded-full bg-violet font-bold text-white">
              Anonymous
            </button>
          </div>
          <button type="button" onClick={() => onConnect(card, false)} className="mt-2 h-11 w-full rounded-full border border-violet font-bold text-violet">
            Connect directly
          </button>
        </article>
      )}
      {mode === "grid" && (
        <ul className="grid grid-cols-2 gap-3">
          {people.map((person) => (
            <li key={person.id}>
              <button type="button" onClick={() => onConnect(person, false)} className="lyt-card w-full p-3 text-left">
                <Avatar name={person.name} />
                <p className="mt-2 font-bold leading-tight">{person.name}</p>
                <p className="text-xs text-[var(--lyt-muted)]">{person.branch}</p>
              </button>
            </li>
          ))}
        </ul>
      )}
      {!people.length && <p className="py-16 text-center text-sm text-[var(--lyt-muted)]">No students match those filters.</p>}
    </div>
  );
}

function ThreadView({
  thread,
  draft,
  setDraft,
  textSize,
  onBack,
  onInfo,
  onSend,
}: {
  thread: Thread;
  draft: string;
  setDraft: (value: string) => void;
  textSize: number;
  onBack: () => void;
  onInfo: () => void;
  onSend: () => void;
}) {
  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center gap-2 border-b border-[var(--lyt-line)] px-2 py-2">
        <IconButton label="Back" onClick={onBack}>
          <ArrowLeft />
        </IconButton>
        <Avatar name={thread.title} />
        <button type="button" onClick={thread.kind === "group" ? onInfo : undefined} className="min-w-0 flex-1 text-left">
          <p className="truncate font-bold">{thread.title}</p>
          <p className="text-xs text-[var(--lyt-muted)]">
            {thread.kind === "group" ? `${thread.members?.length ?? 1} members` : thread.anonymous ? "Anonymous until you both reveal" : "Direct"}
          </p>
        </button>
      </header>
      <div className="flex flex-1 flex-col gap-2 overflow-y-auto px-3 py-4" style={{ fontSize: textSize }}>
        {thread.messages.map((message) => {
          const mine = message.from === "me";
          const author = mine ? null : studentById(message.from);
          return (
            <div key={message.id} className={`max-w-[80%] ${mine ? "self-end" : "self-start"}`}>
              {!mine && thread.kind === "group" && (
                <p className="mb-1 text-xs font-bold text-good">{author?.name ?? "Member"}</p>
              )}
              <div
                className={`rounded-2xl px-3 py-2 ${mine ? "rounded-br-md text-white" : "lyt-card rounded-bl-md"}`}
                style={mine ? { background: "var(--lyt-mine)" } : undefined}
              >
                {message.text}
                <p className={`mt-1 text-[10px] ${mine ? "text-white/70" : "text-[var(--lyt-muted)]"}`}>
                  {message.time}
                  {message.edited ? " · edited" : ""}
                </p>
              </div>
            </div>
          );
        })}
      </div>
      <form
        className="flex items-center gap-2 border-t border-[var(--lyt-line)] p-3"
        onSubmit={(event) => {
          event.preventDefault();
          onSend();
        }}
      >
        <span className="grid size-10 place-items-center text-[var(--lyt-muted)]" aria-hidden="true">
          <ImageIcon className="size-5" />
        </span>
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Type a message..."
          className="lyt-input h-11 flex-1"
        />
        {draft.trim() ? (
          <button type="submit" className="grid size-11 place-items-center rounded-full bg-violet text-white" aria-label="Send">
            <Send className="size-4" />
          </button>
        ) : (
          <span className="grid size-11 place-items-center rounded-full bg-violet text-white" aria-hidden="true">
            <Mic className="size-4" />
          </span>
        )}
      </form>
    </div>
  );
}

function GroupInfo({
  thread,
  onBack,
  onMedia,
  onLeave,
  onCopy,
}: {
  thread: Thread;
  onBack: () => void;
  onMedia: () => void;
  onLeave: () => void;
  onCopy: () => void;
}) {
  return (
    <div className="flex h-full flex-col">
      <TopBar title="Group Info" onBack={onBack} />
      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        <section className="lyt-card px-4 py-6 text-center">
          <Avatar name={thread.title} large />
          <h2 className="mt-3 font-display text-2xl font-extrabold">{thread.title}</h2>
          <p className="mt-1 text-sm text-[var(--lyt-muted)]">
            {thread.visibility === "public" ? "Public" : thread.visibility === "official" ? "Official" : "Private"} · {thread.members?.length ?? 1} members
          </p>
          <p className="mt-3 text-sm">{thread.description}</p>
          <p className="mt-2 text-xs text-[var(--lyt-muted)]">Created by {thread.creator}</p>
        </section>
        <button type="button" onClick={onCopy} className="lyt-card flex w-full items-center gap-3 px-4 py-3 text-left">
          <Copy className="size-4 text-violet" />
          <span>
            <span className="block font-bold">Invite link</span>
            <span className="text-sm text-[var(--lyt-muted)]">{thread.invite}</span>
          </span>
        </button>
        <button type="button" onClick={onMedia} className="lyt-card flex w-full items-center justify-between px-4 py-4 text-left font-bold">
          <span className="flex items-center gap-2">
            <ImageIcon className="size-4 text-violet" /> Media
          </span>
          <ChevronRight className="size-4" />
        </button>
        <h3 className="pt-2 font-bold">Members · {thread.members?.length ?? 1}</h3>
        <ul className="lyt-card divide-y divide-[var(--lyt-line)]">
          {(thread.members ?? ["me"]).map((id) => {
            const person = studentById(id);
            return (
              <li key={id} className="flex items-center gap-3 px-3 py-3">
                <Avatar name={person?.name ?? "You"} />
                <span>
                  <span className="block font-bold">{id === "me" ? "You" : person?.name}</span>
                  <span className="text-xs text-[var(--lyt-muted)]">
                    {person?.reg} · {person?.branch}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
        <button type="button" onClick={onLeave} className="h-12 w-full rounded-2xl border border-danger font-bold text-danger">
          Leave Group
        </button>
      </div>
    </div>
  );
}

function SearchView({
  query,
  setQuery,
  searchBy,
  setSearchBy,
  people,
  groups,
  onBack,
  onOpenFilters,
  onPerson,
  onGroup,
}: {
  query: string;
  setQuery: (value: string) => void;
  searchBy: "Name" | "Company" | "Reg No" | "Groups";
  setSearchBy: (value: "Name" | "Company" | "Reg No" | "Groups") => void;
  people: Student[];
  groups: Thread[];
  onBack: () => void;
  onOpenFilters: () => void;
  onPerson: (student: Student) => void;
  onGroup: (id: string) => void;
}) {
  const showGroups = searchBy === "Groups";
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 px-2 py-2">
        <IconButton label="Back" onClick={onBack}>
          <ArrowLeft />
        </IconButton>
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search people..." className="lyt-input h-11 flex-1" />
        <IconButton label="Filters" onClick={onOpenFilters}>
          <SlidersHorizontal />
        </IconButton>
      </div>
      <div className="flex gap-2 overflow-x-auto px-4 py-2">
        {(["Name", "Company", "Reg No", "Groups"] as const).map((chip) => (
          <button key={chip} type="button" className="lyt-chip" data-on={searchBy === chip} onClick={() => setSearchBy(chip)}>
            {chip}
          </button>
        ))}
      </div>
      <div className="flex-1 overflow-y-auto">
        {showGroups
          ? groups.map((group) => (
              <button key={group.id} type="button" onClick={() => onGroup(group.id)} className="flex w-full items-center gap-3 px-4 py-3 text-left">
                <Avatar name={group.title} />
                <span className="font-bold">{group.title}</span>
              </button>
            ))
          : people.map((person) => (
              <button key={person.id} type="button" onClick={() => onPerson(person)} className="flex w-full items-center gap-3 px-4 py-3 text-left">
                <Avatar name={person.name} />
                <span>
                  <span className="block font-bold">{person.name}</span>
                  <span className="text-xs text-[var(--lyt-muted)]">
                    {searchBy === "Company" ? person.company || "No company listed" : searchBy === "Reg No" ? person.reg : `${person.branch} · ${person.year}`}
                  </span>
                </span>
              </button>
            ))}
      </div>
    </div>
  );
}

function Profile({
  dark,
  setDark,
  visible,
  setVisible,
  altEmail,
  onBack,
  go,
}: {
  dark: boolean;
  setDark: (value: boolean) => void;
  visible: boolean;
  setVisible: (value: boolean) => void;
  altEmail: string;
  onBack: () => void;
  go: (screen: Screen) => void;
}) {
  return (
    <div className="flex h-full flex-col">
      <TopBar title="My Profile" onBack={onBack} action={<Share2 className="size-5" />} />
      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
        <section className="lyt-card p-4">
          <div className="flex items-center gap-3">
            <Avatar name={me.initials} large />
            <div>
              <h2 className="font-display text-xl font-extrabold">You</h2>
              <p className="text-sm text-[var(--lyt-muted)]">{me.bio}</p>
            </div>
          </div>
          <dl className="mt-4 divide-y divide-[var(--lyt-line)] text-sm">
            {[
              ["Branch", me.branch],
              ["State", me.state],
              ["City", me.city],
              ["Club / Society", me.clubs.join(" · ")],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 py-3">
                <dt className="text-[var(--lyt-muted)]">{label}</dt>
                <dd className="text-right font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <SectionLabel icon={<Lock className="size-4" />} title="Security & Privacy" />
        <div className="lyt-card divide-y divide-[var(--lyt-line)]">
          <Row label="Blocked Users" onClick={() => undefined} />
          <Row label="Chat Backup" onClick={() => go("backup")} />
          <Row label="Alternative Email" hint={altEmail || "Not set — tap to add"} onClick={() => go("email")} />
        </div>
        <SectionLabel icon={<Settings className="size-4" />} title="App Settings" />
        <div className="lyt-card divide-y divide-[var(--lyt-line)]">
          <ToggleRow label="Visible on Explore" hint="Others can discover you in Explore" on={visible} set={setVisible} />
          <ToggleRow label="Dark Mode" hint="Switch between light and dark theme" on={dark} set={setDark} />
          <Row label="Notifications" onClick={() => go("notifications")} />
          <Row label="Chat Theme" hint="Customize your chat look" onClick={() => go("theme")} />
          <Row label="Campus News" onClick={() => go("news")} />
        </div>
        <button type="button" onClick={() => go("invite")} className="h-12 w-full rounded-2xl bg-violet font-bold text-white">
          Invite anonymously
        </button>
        <Link to="/" className="flex h-12 items-center justify-center rounded-2xl bg-danger font-bold text-white">
          Back to website
        </Link>
      </div>
    </div>
  );
}

function Notifications({
  notifs,
  toggle,
  onBack,
}: {
  notifs: {
    messages: boolean;
    connections: boolean;
    news: boolean;
    highlights: boolean;
    sound: boolean;
    haptics: boolean;
  };
  toggle: (key: "messages" | "connections" | "news" | "highlights" | "sound" | "haptics") => void;
  onBack: () => void;
}) {
  return (
    <div className="flex h-full flex-col">
      <TopBar title="Notification Settings" onBack={onBack} />
      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        <div className="lyt-card divide-y divide-[var(--lyt-line)]">
          <p className="flex items-center gap-2 px-4 pt-4 font-bold">
            <Bell className="size-4 text-violet" /> Notifications
          </p>
          <ToggleRow label="Messages" hint="Notify when you get new messages" on={notifs.messages} set={() => toggle("messages")} />
          <ToggleRow label="Connections" hint="Notify on new connections and reveals" on={notifs.connections} set={() => toggle("connections")} />
          <ToggleRow label="Campus News" hint="Notify when new news is published" on={notifs.news} set={() => toggle("news")} />
          <ToggleRow label="Campus Highlights" hint="Nudges for new profiles, news, and groups" on={notifs.highlights} set={() => toggle("highlights")} />
        </div>
        <div className="lyt-card divide-y divide-[var(--lyt-line)]">
          <p className="flex items-center gap-2 px-4 pt-4 font-bold">
            <Settings className="size-4 text-violet" /> App Experience
          </p>
          <ToggleRow label="App Sound" hint="Play sounds on send and receive" on={notifs.sound} set={() => toggle("sound")} />
          <ToggleRow label="App Haptics" hint="Vibrate on interactions" on={notifs.haptics} set={() => toggle("haptics")} />
        </div>
      </div>
    </div>
  );
}

function ChatTheme({
  bubble,
  setBubble,
  textSize,
  setTextSize,
  onBack,
}: {
  bubble: string;
  setBubble: (value: string) => void;
  textSize: number;
  setTextSize: (value: number) => void;
  onBack: () => void;
}) {
  const presets = [
    ["default", "Default", "#7c5cff"],
    ["midnight", "Midnight", "#3d2a55"],
    ["ocean", "Ocean", "#0f4c6e"],
    ["forest", "Forest", "#1c4d34"],
    ["sunset", "Sunset", "#7a4324"],
  ] as const;
  return (
    <div className="flex h-full flex-col">
      <TopBar title="Chat Theme" onBack={onBack} />
      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
        <div className="lyt-card space-y-2 p-4">
          <p className="text-sm font-bold">Partner Name</p>
          <p className="w-fit rounded-2xl bg-[var(--lyt-soft)] px-3 py-2 text-sm">Hey! What's up?</p>
          <p className="ml-auto w-fit rounded-2xl px-3 py-2 text-sm text-white" style={{ background: bubbleColors[bubble] }}>
            Not much, you?
          </p>
        </div>
        <p className="text-xs font-bold tracking-wide text-[var(--lyt-muted)]">PRESETS</p>
        <div className="flex gap-3 overflow-x-auto">
          {presets.map(([id, label, color]) => (
            <button key={id} type="button" onClick={() => setBubble(id)} className="grid justify-items-center gap-1 text-xs">
              <span className="size-10 rounded-full border-2" style={{ background: color, borderColor: bubble === id ? "var(--lyt-text)" : "transparent" }} />
              {label}
            </button>
          ))}
        </div>
        <label className="flex items-center justify-between gap-3 text-sm font-semibold">
          Text size
          <input type="range" min={13} max={20} value={textSize} onChange={(event) => setTextSize(Number(event.target.value))} className="accent-violet" />
          <span>{textSize}px</span>
        </label>
      </div>
    </div>
  );
}

function Backup({
  backedUp,
  messages,
  groups,
  onBack,
  onBackup,
}: {
  backedUp: boolean;
  messages: number;
  groups: number;
  onBack: () => void;
  onBackup: () => void;
}) {
  return (
    <div className="flex h-full flex-col">
      <TopBar title="Chat Backup" onBack={onBack} />
      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm leading-relaxed">
        <section className="lyt-card p-4">
          <p className="flex items-center gap-2 font-bold">
            <Cloud className="size-4" /> Backup Status
          </p>
          <p className="mt-2">Google account: {backedUp ? "This device" : "Not configured"}</p>
          <p className="text-[var(--lyt-muted)]">{backedUp ? `${messages} messages · ${groups} groups in this preview` : "Last backup: Never"}</p>
        </section>
        <button type="button" onClick={onBackup} className="h-12 w-full rounded-2xl bg-violet font-bold text-white">
          Back Up Now
        </button>
        <section className="lyt-card p-4 text-[var(--lyt-muted)]">
          <p className="flex items-center gap-2 font-bold text-[var(--lyt-text)]">
            <Volume2 className="size-4" /> About Backup
          </p>
          <p className="mt-2">
            On the phone, chats and media back up to your own Google Drive. This website preview keeps a local copy instead — it never uploads your messages.
          </p>
        </section>
      </div>
    </div>
  );
}

function AltEmail({
  emailDraft,
  setEmailDraft,
  onBack,
  onSave,
}: {
  emailDraft: string;
  setEmailDraft: (value: string) => void;
  onBack: () => void;
  onSave: () => void;
}) {
  return (
    <div className="flex h-full flex-col">
      <TopBar title="Alternative Email" onBack={onBack} />
      <div className="px-4 py-6">
        <div className="lyt-card p-5">
          <h2 className="font-display text-2xl font-extrabold">Alternative Email</h2>
          <p className="mt-2 text-sm text-[var(--lyt-muted)]">Use a personal email to log in to CampusLYT, even without VIT email.</p>
          <input value={emailDraft} onChange={(event) => setEmailDraft(event.target.value)} placeholder="Enter your personal email" className="lyt-input mt-4" />
          <button type="button" onClick={onSave} className="mt-4 ml-auto block font-bold text-violet">
            Send OTP
          </button>
          <p className="mt-3 text-xs text-[var(--lyt-muted)]">Preview saves it on this device. The app emails a one-time code.</p>
        </div>
      </div>
    </div>
  );
}

function Events({ onBack, onConfessions }: { onBack: () => void; onConfessions: () => void }) {
  return (
    <div className="flex h-full flex-col">
      <TopBar title="Event Section" onBack={onBack} />
      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        <p className="flex items-start gap-2 text-xs text-[var(--lyt-muted)]">
          <Cloud className="size-4 shrink-0" /> Live campus events are not included in drive backups.
        </p>
        <button type="button" onClick={onConfessions} className="lyt-card flex w-full items-center gap-3 p-4 text-left">
          <span className="grid size-12 place-items-center rounded-2xl bg-[#ece6ff] text-violet">
            <MessageCircle />
          </span>
          <span className="flex-1">
            <span className="flex items-center gap-2 font-bold">
              Campus Confessions <span className="rounded-full bg-violet px-2 py-0.5 text-[10px] text-white">LIVE</span>
            </span>
            <span className="mt-1 block text-sm text-[var(--lyt-muted)]">Post thoughts anonymously with a daily rotating alias.</span>
          </span>
          <ChevronRight />
        </button>
        {[
          ["Campus Radar", "Discover spontaneous hangouts and study spots nearby."],
          ["Campus Polls", "Vote on quick daily questions across campus."],
          ["11:11 Initiative", "A once-a-day prompt to say the thing you’ve been sitting on."],
        ].map(([title, text]) => (
          <article key={title} className="lyt-card flex items-center gap-3 p-4 opacity-70">
            <span className="grid size-12 place-items-center rounded-2xl bg-[var(--lyt-soft)]">
              <Calendar />
            </span>
            <span>
              <span className="flex items-center gap-2 font-bold">
                {title} <span className="rounded-full bg-[var(--lyt-soft)] px-2 py-0.5 text-[10px]">COMING SOON</span>
              </span>
              <span className="mt-1 block text-sm text-[var(--lyt-muted)]">{text}</span>
            </span>
          </article>
        ))}
      </div>
    </div>
  );
}

function Confessions({
  posts,
  text,
  setText,
  onBack,
  onPost,
}: {
  posts: Confession[];
  text: string;
  setText: (value: string) => void;
  onBack: () => void;
  onPost: () => void;
}) {
  return (
    <div className="flex h-full flex-col">
      <TopBar title="Campus Confessions" onBack={onBack} />
      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        <p className="text-xs text-[var(--lyt-muted)]">Today’s alias: Quiet Comet. Posts in this preview stay on your device.</p>
        {posts.map((post) => (
          <article key={post.id} className="lyt-card p-4">
            <p className="text-xs font-bold text-violet">{post.alias}</p>
            <p className="mt-1 text-sm leading-relaxed">{post.text}</p>
            {post.replies.map((reply) => (
              <p key={reply.text} className="mt-2 rounded-xl bg-[var(--lyt-soft)] px-3 py-2 text-sm">
                <span className="font-bold">{reply.alias}: </span>
                {reply.text}
              </p>
            ))}
          </article>
        ))}
      </div>
      <form
        className="flex gap-2 border-t border-[var(--lyt-line)] p-3"
        onSubmit={(event) => {
          event.preventDefault();
          onPost();
        }}
      >
        <input value={text} onChange={(event) => setText(event.target.value)} placeholder="Confess anonymously" className="lyt-input h-11 flex-1" />
        <button type="submit" className="h-11 rounded-full bg-violet px-4 font-bold text-white">
          Post
        </button>
      </form>
    </div>
  );
}

function NewsList({ items, onBack, onOpen }: { items: NewsItem[]; onBack: () => void; onOpen: (slug: string) => void }) {
  return (
    <div className="flex h-full flex-col">
      <TopBar title="Campus News" onBack={onBack} />
      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {items.map((item) => (
          <button key={item.slug} type="button" onClick={() => onOpen(item.slug)} className="lyt-card block w-full p-4 text-left">
            <p className="text-xs font-bold text-violet">{item.category}</p>
            <p className="mt-1 font-bold leading-snug">{item.title}</p>
            <p className="mt-2 text-xs text-[var(--lyt-muted)]">
              {item.upVotes} up · {item.downVotes} down
            </p>
          </button>
        ))}
        {!items.length && <p className="text-sm text-[var(--lyt-muted)]">News is loading…</p>}
      </div>
    </div>
  );
}

function Article({
  item,
  vote,
  onVote,
  onBack,
}: {
  item: NewsItem;
  vote?: "up" | "down";
  onVote: (direction: "up" | "down") => void;
  onBack: () => void;
}) {
  return (
    <div className="flex h-full flex-col">
      <TopBar title="Campus News" onBack={onBack} />
      <article className="flex-1 overflow-y-auto px-4 py-4">
        <div className="grid h-40 place-items-center rounded-3xl bg-marker font-display text-4xl font-extrabold text-ink">GOOD NEWS</div>
        <p className="mt-4 text-sm font-bold text-violet">{item.category}</p>
        <div className="mt-3 flex gap-2">
          <button type="button" onClick={() => onVote("up")} className="lyt-chip" data-on={vote === "up"}>
            Up {item.upVotes}
          </button>
          <button type="button" onClick={() => onVote("down")} className="lyt-chip" data-on={vote === "down"}>
            Down {item.downVotes}
          </button>
        </div>
        <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight">{item.title}</h2>
        <p className="mt-2 text-sm text-[var(--lyt-muted)]">{item.publishedOn}</p>
        <p className="mt-1 text-sm text-[var(--lyt-muted)]">{item.summary}</p>
        {item.body.split("\n\n").map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className="mt-4 text-sm leading-relaxed">
            {paragraph}
          </p>
        ))}
      </article>
    </div>
  );
}

function Invite({
  left,
  email,
  setEmail,
  pick,
  setPick,
  onBack,
  onSend,
}: {
  left: number;
  email: string;
  setEmail: (value: string) => void;
  pick: number;
  setPick: (value: number) => void;
  onBack: () => void;
  onSend: () => void;
}) {
  return (
    <div className="flex h-full flex-col">
      <TopBar title="Anonymous Invite" onBack={onBack} />
      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        <h2 className="font-display text-2xl font-extrabold">Anonymous Invite</h2>
        <p className="text-sm text-[var(--lyt-muted)]">You have {left} invites remaining today</p>
        <input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Their VIT Bhopal email" className="lyt-input" />
        <p className="text-sm font-semibold">Choose a message</p>
        {inviteTemplates.map((template, index) => (
          <button
            key={template}
            type="button"
            onClick={() => setPick(index)}
            className={`w-full rounded-2xl px-3 py-3 text-left text-sm ${pick === index ? "bg-[#ece6ff]" : "bg-[var(--lyt-card)]"}`}
          >
            <span className={`mr-2 inline-block size-3 rounded-full border ${pick === index ? "bg-violet" : ""}`} />
            {template}
          </button>
        ))}
        <button type="button" onClick={onSend} className="h-12 w-full rounded-full bg-violet font-bold text-white">
          Send Anonymous Invite
        </button>
      </div>
    </div>
  );
}

function FilterSheet({
  value,
  setValue,
  onClose,
  onApply,
}: {
  value: Filters;
  setValue: (value: Filters) => void;
  onClose: () => void;
  onApply: () => void;
}) {
  const states = ["All", ...new Set(students.map((student) => student.state))];
  const cities = ["All", ...new Set(students.map((student) => student.city))];
  const fields: { key: keyof Filters; label: string; options: string[] }[] = [
    { key: "club", label: "Club", options: ["All", ...clubs] },
    { key: "branch", label: "Branch", options: ["All", ...branches] },
    { key: "year", label: "Year (Batch)", options: ["All", ...years] },
    { key: "state", label: "State", options: states },
    { key: "city", label: "City", options: cities },
  ];
  return (
    <div className="absolute inset-0 z-30 flex items-end bg-ink/40">
      <div className="lyt-card max-h-[85%] w-full overflow-y-auto rounded-t-3xl p-4">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[var(--lyt-line)]" />
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-xl font-extrabold">Filter Search</h2>
          <button type="button" className="font-bold text-danger" onClick={() => setValue(emptyFilters)}>
            Reset
          </button>
        </div>
        <div className="space-y-3">
          {fields.map((field) => (
            <label key={field.key} className="block text-sm font-semibold">
              {field.label}
              <select
                value={value[field.key]}
                onChange={(event) => setValue({ ...value, [field.key]: event.target.value })}
                className="lyt-input mt-1"
              >
                {field.options.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <button type="button" onClick={onApply} className="mt-4 h-12 w-full rounded-full bg-violet font-bold text-white">
          Apply Filters
        </button>
        <button type="button" onClick={onClose} className="mt-2 h-11 w-full font-semibold">
          Close
        </button>
      </div>
    </div>
  );
}

function Avatar({ name, large = false }: { name: string; large?: boolean }) {
  const letter = name.replace(/[^A-Za-z]/g, "").slice(0, 1).toUpperCase() || "C";
  return (
    <span className={`grid shrink-0 place-items-center rounded-full bg-violet font-bold text-white ${large ? "mx-auto size-16 text-xl" : "size-11"}`}>
      {letter}
    </span>
  );
}

function TopBar({ title, onBack, action }: { title: string; onBack: () => void; action?: ReactNode }) {
  return (
    <header className="flex items-center gap-1 border-b border-[var(--lyt-line)] px-2 py-2">
      <IconButton label="Back" onClick={onBack}>
        <ArrowLeft />
      </IconButton>
      <h1 className="flex-1 font-display text-lg font-extrabold">{title}</h1>
      {action}
    </header>
  );
}

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className="grid size-11 place-items-center">
      {children}
    </button>
  );
}

function Row({ label, hint, onClick }: { label: string; hint?: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left">
      <span>
        <span className="block font-semibold">{label}</span>
        {hint && <span className="text-xs text-good">{hint}</span>}
      </span>
      <ChevronRight className="size-4 text-[var(--lyt-muted)]" />
    </button>
  );
}

function ToggleRow({
  label,
  hint,
  on,
  set,
}: {
  label: string;
  hint?: string;
  on: boolean;
  set: (value: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 px-4 py-3">
      <span>
        <span className="block font-semibold">{label}</span>
        {hint && <span className="text-xs text-[var(--lyt-muted)]">{hint}</span>}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={label}
        onClick={() => set(!on)}
        className={`relative h-7 w-12 rounded-full ${on ? "bg-violet" : "bg-zinc-300"}`}
      >
        <span className={`absolute top-0.5 size-6 rounded-full bg-white shadow ${on ? "left-5" : "left-0.5"}`} />
      </button>
    </div>
  );
}

function SectionLabel({ icon, title }: { icon: ReactNode; title: string }) {
  return (
    <p className="flex items-center gap-2 text-sm font-bold text-[var(--lyt-muted)]">
      {icon}
      {title}
    </p>
  );
}
