import { o as __toESM } from "../_runtime.mjs";
import { qt as require_react, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as Cloud, E as Bell, O as ArrowLeft, S as Copy, T as Calendar, d as Send, f as Search, g as MessageCircle, h as Mic, l as Share2, n as Volume2, o as Star, p as Plus, r as Users, s as SlidersHorizontal, u as Settings, v as Lock, w as ChevronRight, y as Image } from "../_libs/lucide-react.mjs";
import { a as bumpCounter, o as listNews, s as reactToNews } from "./router-CPAUtsxW.mjs";
import { a as inviteTemplates, c as starterThreads, d as years, l as studentById, n as branches, o as me, r as clubs, s as starterConfessions, u as students } from "./seed-DmLZYqGW.mjs";
// node_modules/.nitro/vite/services/ssr/assets/app-BW6mwtdc.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var emptyFilters = {
	club: "All",
	branch: "All",
	year: "All",
	state: "All",
	city: "All"
};
var bubbleColors = {
	default: "#7c5cff",
	midnight: "#3d2a55",
	ocean: "#0f4c6e",
	forest: "#1c4d34",
	sunset: "#7a4324"
};
function CampusApp() {
	const [screen, setScreen] = (0, import_react.useState)("splash");
	const [threads, setThreads] = (0, import_react.useState)(starterThreads);
	const [activeId, setActiveId] = (0, import_react.useState)(null);
	const [chatFilter, setChatFilter] = (0, import_react.useState)("All");
	const [groupFilter, setGroupFilter] = (0, import_react.useState)("All");
	const [exploreMode, setExploreMode] = (0, import_react.useState)("cards");
	const [cardIndex, setCardIndex] = (0, import_react.useState)(0);
	const [connections, setConnections] = (0, import_react.useState)([]);
	const [draft, setDraft] = (0, import_react.useState)("");
	const [query, setQuery] = (0, import_react.useState)("");
	const [searchBy, setSearchBy] = (0, import_react.useState)("Name");
	const [filters, setFilters] = (0, import_react.useState)(emptyFilters);
	const [draftFilters, setDraftFilters] = (0, import_react.useState)(emptyFilters);
	const [showFilters, setShowFilters] = (0, import_react.useState)(false);
	const [dark, setDark] = (0, import_react.useState)(false);
	const [visible, setVisible] = (0, import_react.useState)(true);
	const [notifs, setNotifs] = (0, import_react.useState)({
		messages: true,
		connections: true,
		news: true,
		highlights: true,
		sound: true,
		haptics: true
	});
	const [bubble, setBubble] = (0, import_react.useState)("default");
	const [textSize, setTextSize] = (0, import_react.useState)(15);
	const [altEmail, setAltEmail] = (0, import_react.useState)("");
	const [emailDraft, setEmailDraft] = (0, import_react.useState)("");
	const [invitesLeft, setInvitesLeft] = (0, import_react.useState)(4);
	const [inviteEmail, setInviteEmail] = (0, import_react.useState)("");
	const [invitePick, setInvitePick] = (0, import_react.useState)(0);
	const [notice, setNotice] = (0, import_react.useState)("");
	const [confessions, setConfessions] = (0, import_react.useState)(starterConfessions);
	const [confessionText, setConfessionText] = (0, import_react.useState)("");
	const [news, setNews] = (0, import_react.useState)([]);
	const [articleSlug, setArticleSlug] = (0, import_react.useState)(null);
	const [votes, setVotes] = (0, import_react.useState)({});
	const [backedUp, setBackedUp] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		listNews().then(setNews).catch(() => setNews([]));
	}, []);
	const active = threads.find((thread) => thread.id === activeId) ?? null;
	const article = news.find((item) => item.slug === articleSlug) ?? null;
	const filteredStudents = (0, import_react.useMemo)(() => {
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
	}, [
		filters,
		query,
		screen,
		searchBy,
		visible
	]);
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
	function flash(message) {
		setNotice(message);
		window.setTimeout(() => setNotice(""), 2400);
	}
	function openThread(id) {
		setActiveId(id);
		setThreads((list) => list.map((thread) => thread.id === id ? {
			...thread,
			unread: 0
		} : thread));
		setScreen("thread");
	}
	function connect(student, anonymous) {
		setConnections((ids) => ids.includes(student.id) ? ids : [...ids, student.id]);
		const id = `dm-${student.id}`;
		setThreads((list) => {
			if (list.some((thread) => thread.id === id)) return list;
			return [{
				id,
				title: anonymous ? `Hidden · ${student.initials}` : student.name,
				kind: "direct",
				anonymous,
				preview: anonymous ? "You started an anonymous chat" : "Say hello",
				messages: anonymous ? [{
					id: crypto.randomUUID(),
					from: "me",
					text: "Hey — reaching out anonymously. Fine to talk here first?",
					time: "now"
				}] : []
			}, ...list];
		});
		setCardIndex((index) => index + 1);
		flash(anonymous ? `Anonymous chat opened with ${student.name}` : `Connected with ${student.name}`);
		if (!anonymous) openThread(id);
	}
	function sendMessage() {
		if (!active || !draft.trim()) return;
		const text = draft.trim();
		setThreads((list) => list.map((thread) => thread.id === active.id ? {
			...thread,
			preview: `You: ${text}`,
			messages: [...thread.messages, {
				id: crypto.randomUUID(),
				from: "me",
				text,
				time: "now"
			}]
		} : thread));
		setDraft("");
	}
	async function vote(slug, direction) {
		if (votes[slug]) return;
		setVotes((current) => ({
			...current,
			[slug]: direction
		}));
		const updated = await reactToNews({ data: {
			slug,
			vote: direction
		} });
		if (updated) setNews((items) => items.map((item) => item.slug === slug ? updated : item));
	}
	const card = filteredStudents[cardIndex % Math.max(filteredStudents.length, 1)];
	const showTabs = screen === "chats" || screen === "explore" || screen === "groups";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-dvh bg-navy lg:grid lg:place-items-center lg:p-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `lyt-app relative mx-auto flex h-dvh w-full max-w-[440px] flex-col lg:h-[min(920px,calc(100dvh-3rem))] lg:overflow-hidden lg:rounded-[2rem] lg:ring-1 lg:ring-white/15 ${dark ? "lyt-dark" : ""}`,
			style: { ["--lyt-mine"]: bubbleColors[bubble] },
			children: [
				notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "absolute left-1/2 top-3 z-20 w-[min(20rem,calc(100%-2rem))] -translate-x-1/2 rounded-full bg-ink px-4 py-2 text-center text-sm text-cream shadow-lg",
					children: notice
				}),
				screen === "splash" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Splash, { onEnter: () => {
					setScreen("restore");
					bumpCounter({ data: "preview_opens" }).catch(() => void 0);
				} }),
				screen === "restore" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Restore, {
					onRestore: () => {
						setThreads(starterThreads);
						setBackedUp(true);
						setScreen("chats");
					},
					onFresh: () => {
						setThreads([]);
						setScreen("chats");
					}
				}),
				showTabs && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppHeader, {
						onSearch: () => setScreen("search"),
						onEvents: () => setScreen("events"),
						onProfile: () => setScreen("profile")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex gap-2 overflow-x-auto px-4 py-3",
						children: (screen === "groups" ? [
							"All",
							"Official",
							"Archived",
							"Private",
							"Public"
						] : [
							"All",
							"Archived",
							"Unread",
							"Anonymous"
						]).map((chip) => {
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "lyt-chip",
								"data-on": (screen === "groups" ? groupFilter : chatFilter) === chip,
								onClick: () => screen === "groups" ? setGroupFilter(chip) : setChatFilter(chip),
								children: chip
							}, chip);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-h-0 flex-1 overflow-y-auto",
						children: [
							screen === "chats" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatList, {
								threads: chatThreads,
								onOpen: openThread,
								onSearch: () => setScreen("search")
							}),
							screen === "explore" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Explore, {
								mode: exploreMode,
								setMode: setExploreMode,
								card: filteredStudents.length ? card : void 0,
								people: filteredStudents,
								onSkip: () => setCardIndex((index) => index + 1),
								onConnect: connect,
								onOpenFilters: () => {
									setDraftFilters(filters);
									setShowFilters(true);
								}
							}),
							screen === "groups" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GroupList, {
								threads: groupThreads,
								onOpen: openThread,
								onCreate: () => {
									const id = crypto.randomUUID();
									setThreads((list) => [{
										id,
										title: "New group",
										kind: "group",
										visibility: "private",
										members: ["me"],
										description: "Private group. Add a description from group info.",
										invite: id.slice(0, 12),
										creator: "You",
										preview: "Group created",
										messages: []
									}, ...list]);
									setActiveId(id);
									setScreen("groupInfo");
								}
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomNav, {
						screen,
						setScreen
					})
				] }),
				screen === "thread" && active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThreadView, {
					thread: active,
					draft,
					setDraft,
					textSize,
					onBack: () => setScreen(active.kind === "group" ? "groups" : "chats"),
					onInfo: () => setScreen("groupInfo"),
					onSend: sendMessage
				}),
				screen === "groupInfo" && active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GroupInfo, {
					thread: active,
					onBack: () => setScreen("thread"),
					onMedia: () => flash("Shared photos and voice notes show up here in the mobile app."),
					onLeave: () => {
						setThreads((list) => list.filter((thread) => thread.id !== active.id));
						setScreen("groups");
					},
					onCopy: () => {
						navigator.clipboard?.writeText(active.invite ?? "").catch(() => void 0);
						flash("Invite link copied");
					}
				}),
				screen === "search" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchView, {
					query,
					setQuery,
					searchBy,
					setSearchBy,
					people: filteredStudents,
					groups: threads.filter((thread) => thread.kind === "group" && thread.title.toLowerCase().includes(query.toLowerCase())),
					onBack: () => setScreen("explore"),
					onOpenFilters: () => {
						setDraftFilters(filters);
						setShowFilters(true);
					},
					onPerson: (student) => connect(student, false),
					onGroup: openThread
				}),
				screen === "profile" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Profile, {
					dark,
					setDark,
					visible,
					setVisible,
					altEmail,
					onBack: () => setScreen("chats"),
					go: setScreen
				}),
				screen === "notifications" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Notifications, {
					notifs,
					toggle: (key) => setNotifs((current) => ({
						...current,
						[key]: !current[key]
					})),
					onBack: () => setScreen("profile")
				}),
				screen === "theme" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatTheme, {
					bubble,
					setBubble,
					textSize,
					setTextSize,
					onBack: () => setScreen("profile")
				}),
				screen === "backup" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Backup, {
					backedUp,
					messages: threads.reduce((sum, thread) => sum + thread.messages.length, 0),
					groups: threads.filter((thread) => thread.kind === "group").length,
					onBack: () => setScreen("profile"),
					onBackup: () => {
						setBackedUp(true);
						flash("Preview backup saved on this device");
					}
				}),
				screen === "email" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AltEmail, {
					emailDraft,
					setEmailDraft,
					onBack: () => setScreen("profile"),
					onSave: () => {
						if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailDraft)) {
							flash("Enter a valid personal email");
							return;
						}
						setAltEmail(emailDraft);
						setScreen("profile");
						flash("Recovery email saved on this device");
					}
				}),
				screen === "events" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Events, {
					onBack: () => setScreen("chats"),
					onConfessions: () => setScreen("confessions")
				}),
				screen === "confessions" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Confessions, {
					posts: confessions,
					text: confessionText,
					setText: setConfessionText,
					onBack: () => setScreen("events"),
					onPost: () => {
						if (!confessionText.trim()) return;
						setConfessions((list) => [{
							id: crypto.randomUUID(),
							alias: "Quiet Comet",
							text: confessionText.trim(),
							replies: []
						}, ...list]);
						setConfessionText("");
						flash("Posted with today’s alias on this device");
					}
				}),
				screen === "news" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NewsList, {
					items: news,
					onBack: () => setScreen("chats"),
					onOpen: (slug) => {
						setArticleSlug(slug);
						setScreen("article");
					}
				}),
				screen === "article" && article && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Article, {
					item: article,
					vote: votes[article.slug],
					onVote: (direction) => vote(article.slug, direction),
					onBack: () => setScreen("news")
				}),
				screen === "invite" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Invite, {
					left: invitesLeft,
					email: inviteEmail,
					setEmail: setInviteEmail,
					pick: invitePick,
					setPick: setInvitePick,
					onBack: () => setScreen("profile"),
					onSend: () => {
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
					}
				}),
				showFilters && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterSheet, {
					value: draftFilters,
					setValue: setDraftFilters,
					onClose: () => setShowFilters(false),
					onApply: () => {
						setFilters(draftFilters);
						setCardIndex(0);
						setShowFilters(false);
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "sr-only",
					children: "Back to website"
				})
			]
		})
	});
}
function Splash({ onEnter }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative flex h-full flex-col items-center justify-center bg-navy px-6 text-center text-cream",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "absolute left-4 top-4 text-sm font-semibold text-cream/70",
				children: "Website"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid size-24 place-items-center rounded-full border border-violet/70",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "size-10 fill-violet text-violet" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "mt-6 font-display text-4xl font-extrabold",
				children: ["Campus", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-violet",
					children: "LYT"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-cream/80",
				children: "Enjoy your life"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Stay anonymous. Find your vibe." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-4 h-1 w-10 rounded-full bg-violet" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onEnter,
				className: "mt-8 flex h-12 w-full max-w-sm items-center justify-center gap-2 rounded-2xl bg-violet text-base font-bold text-white",
				children: "Sign in with VIT Email"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 flex items-center gap-2 text-sm text-cream/70",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-sm bg-good" }), " Exclusive to VIT Bhopal students"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 max-w-xs text-xs leading-relaxed text-cream/50",
				children: "Web preview. The mobile app verifies your @vitbhopal.ac.in Google account. Chats here stay on this device. News reactions are live."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				className: "absolute inset-x-0 bottom-0 h-28 w-full text-violet",
				viewBox: "0 0 400 90",
				preserveAspectRatio: "none",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					fill: "currentColor",
					opacity: "0.35",
					d: "M0 40c60 30 120 40 200 20s140-10 200 10v20H0Z"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					fill: "currentColor",
					opacity: "0.55",
					d: "M0 58c80 20 140 24 220 8s120 0 180 12v12H0Z"
				})]
			})
		]
	});
}
function Restore({ onRestore, onFresh }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col items-center justify-center bg-navy px-6 text-center text-cream",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cloud, { className: "size-12 text-marker" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-4 font-display text-3xl font-extrabold",
				children: "Backup Found!"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-cream/70",
				children: "Last backed up: Dec 14, 2026 at 10:25 pm"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-cream/70",
				children: "Total size: 4.4 MB (76 media files)"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm font-semibold text-violet",
				children: "1385 messages · 43 group messages · 3 groups"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onRestore,
				className: "mt-6 h-12 w-full max-w-sm rounded-full bg-violet font-bold text-white",
				children: "Restore Chats"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onFresh,
				className: "mt-3 h-12 w-full max-w-sm rounded-full border border-white/30 font-bold",
				children: "Start Fresh"
			})
		]
	});
}
function AppHeader({ onSearch, onEvents, onProfile }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "flex items-center gap-3 border-b border-[var(--lyt-line)] px-4 py-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onProfile,
				className: "grid size-10 place-items-center rounded-full bg-violet font-bold text-white",
				"aria-label": "My profile",
				children: "Y"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "flex-1 font-display text-xl font-extrabold",
				children: ["Campus", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-violet",
					children: "LYT"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onSearch,
				className: "grid size-11 place-items-center",
				"aria-label": "Search",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-5" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onEvents,
				className: "grid size-11 place-items-center",
				"aria-label": "Events",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "size-5" })
			})
		]
	});
}
function BottomNav({ screen, setScreen }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		className: "grid grid-cols-3 border-t border-[var(--lyt-line)] bg-[var(--lyt-card)] px-2 py-2",
		children: [
			{
				id: "chats",
				label: "Chats",
				icon: MessageCircle
			},
			{
				id: "explore",
				label: "Explore",
				icon: Search
			},
			{
				id: "groups",
				label: "Groups",
				icon: Users
			}
		].map((item) => {
			const on = screen === item.id;
			const Icon = item.icon;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setScreen(item.id),
				className: "grid justify-items-center gap-1 py-1 text-xs font-semibold",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: `grid size-9 place-items-center rounded-full ${on ? "bg-[#ece6ff] text-violet-deep" : ""}`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5" })
				}), item.label]
			}, item.id);
		})
	});
}
function ChatList({ threads, onOpen, onSearch }) {
	if (!threads.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid h-full place-items-center px-8 text-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl font-extrabold",
				children: "No connections yet"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-[var(--lyt-muted)]",
				children: "Tap the search icon to find someone at VIT Bhopal and make a connection."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: onSearch,
				className: "mt-5 inline-flex h-12 items-center gap-2 rounded-full bg-violet px-5 font-bold text-white",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-4" }), " Start Searching"]
			})
		] })
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: threads.map((thread) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => onOpen(thread.id),
		className: "flex w-full items-center gap-3 px-4 py-3 text-left",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, { name: thread.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "min-w-0 flex-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex items-center gap-1 font-bold",
				children: [thread.title, thread.anonymous && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "size-3.5 text-[var(--lyt-muted)]" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block truncate text-sm text-[var(--lyt-muted)]",
				children: thread.preview
			})]
		})]
	}) }, thread.id)) });
}
function GroupList({ threads, onOpen, onCreate }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-full",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: threads.map((thread) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => onOpen(thread.id),
				className: "flex w-full items-center gap-3 px-4 py-3 text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, { name: thread.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-1 font-bold",
						children: [thread.title, thread.visibility === "public" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-3.5 text-[var(--lyt-muted)]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "size-3.5" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block truncate text-sm text-[var(--lyt-muted)]",
						children: thread.preview
					})]
				})]
			}) }, thread.id)) }),
			!threads.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-6 py-16 text-center text-sm text-[var(--lyt-muted)]",
				children: "No groups in this filter."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onCreate,
				className: "absolute bottom-4 right-4 grid size-14 place-items-center rounded-full bg-violet text-white shadow-lg",
				"aria-label": "New group",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {})
			})
		]
	});
}
function Explore({ mode, setMode, card, people, onSkip, onConnect, onOpenFilters }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 pb-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-2",
					children: ["cards", "grid"].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "lyt-chip capitalize",
						"data-on": mode === item,
						onClick: () => setMode(item),
						children: item
					}, item))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onOpenFilters,
					className: "grid size-11 place-items-center rounded-full border border-[var(--lyt-line)]",
					"aria-label": "Filters",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "size-4" })
				})]
			}),
			mode === "cards" && card && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "lyt-card p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
						name: card.name,
						large: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-4 font-display text-2xl font-extrabold",
						children: card.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-[var(--lyt-muted)]",
						children: [
							card.reg,
							" · ",
							card.branch
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm leading-relaxed",
						children: card.bio
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm text-[var(--lyt-muted)]",
						children: [
							card.city,
							", ",
							card.state,
							" · ",
							card.year,
							card.company ? ` · ${card.company}` : ""
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: card.clubs.map((club) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "lyt-chip",
							children: club
						}, club))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onSkip,
							className: "h-11 rounded-full border border-[var(--lyt-line)] font-bold",
							children: "Skip"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onConnect(card, true),
							className: "h-11 rounded-full bg-violet font-bold text-white",
							children: "Anonymous"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onConnect(card, false),
						className: "mt-2 h-11 w-full rounded-full border border-violet font-bold text-violet",
						children: "Connect directly"
					})
				]
			}),
			mode === "grid" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "grid grid-cols-2 gap-3",
				children: people.map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onConnect(person, false),
					className: "lyt-card w-full p-3 text-left",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, { name: person.name }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 font-bold leading-tight",
							children: person.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[var(--lyt-muted)]",
							children: person.branch
						})
					]
				}) }, person.id))
			}),
			!people.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "py-16 text-center text-sm text-[var(--lyt-muted)]",
				children: "No students match those filters."
			})
		]
	});
}
function ThreadView({ thread, draft, setDraft, textSize, onBack, onInfo, onSend }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-center gap-2 border-b border-[var(--lyt-line)] px-2 py-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						label: "Back",
						onClick: onBack,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, { name: thread.title }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: thread.kind === "group" ? onInfo : void 0,
						className: "min-w-0 flex-1 text-left",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate font-bold",
							children: thread.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[var(--lyt-muted)]",
							children: thread.kind === "group" ? `${thread.members?.length ?? 1} members` : thread.anonymous ? "Anonymous until you both reveal" : "Direct"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-1 flex-col gap-2 overflow-y-auto px-3 py-4",
				style: { fontSize: textSize },
				children: thread.messages.map((message) => {
					const mine = message.from === "me";
					const author = mine ? null : studentById(message.from);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `max-w-[80%] ${mine ? "self-end" : "self-start"}`,
						children: [!mine && thread.kind === "group" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-1 text-xs font-bold text-good",
							children: author?.name ?? "Member"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `rounded-2xl px-3 py-2 ${mine ? "rounded-br-md text-white" : "lyt-card rounded-bl-md"}`,
							style: mine ? { background: "var(--lyt-mine)" } : void 0,
							children: [message.text, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: `mt-1 text-[10px] ${mine ? "text-white/70" : "text-[var(--lyt-muted)]"}`,
								children: [message.time, message.edited ? " · edited" : ""]
							})]
						})]
					}, message.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "flex items-center gap-2 border-t border-[var(--lyt-line)] p-3",
				onSubmit: (event) => {
					event.preventDefault();
					onSend();
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-10 place-items-center text-[var(--lyt-muted)]",
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "size-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: draft,
						onChange: (event) => setDraft(event.target.value),
						placeholder: "Type a message...",
						className: "lyt-input h-11 flex-1"
					}),
					draft.trim() ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "grid size-11 place-items-center rounded-full bg-violet text-white",
						"aria-label": "Send",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-4" })
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-11 place-items-center rounded-full bg-violet text-white",
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "size-4" })
					})
				]
			})
		]
	});
}
function GroupInfo({ thread, onBack, onMedia, onLeave, onCopy }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopBar, {
			title: "Group Info",
			onBack
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex-1 space-y-3 overflow-y-auto px-4 py-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "lyt-card px-4 py-6 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
							name: thread.title,
							large: true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-3 font-display text-2xl font-extrabold",
							children: thread.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm text-[var(--lyt-muted)]",
							children: [
								thread.visibility === "public" ? "Public" : thread.visibility === "official" ? "Official" : "Private",
								" · ",
								thread.members?.length ?? 1,
								" members"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm",
							children: thread.description
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-xs text-[var(--lyt-muted)]",
							children: ["Created by ", thread.creator]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onCopy,
					className: "lyt-card flex w-full items-center gap-3 px-4 py-3 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-4 text-violet" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-bold",
						children: "Invite link"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-[var(--lyt-muted)]",
						children: thread.invite
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onMedia,
					className: "lyt-card flex w-full items-center justify-between px-4 py-4 text-left font-bold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "size-4 text-violet" }), " Media"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "pt-2 font-bold",
					children: ["Members · ", thread.members?.length ?? 1]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "lyt-card divide-y divide-[var(--lyt-line)]",
					children: (thread.members ?? ["me"]).map((id) => {
						const person = studentById(id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center gap-3 px-3 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, { name: person?.name ?? "You" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block font-bold",
								children: id === "me" ? "You" : person?.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs text-[var(--lyt-muted)]",
								children: [
									person?.reg,
									" · ",
									person?.branch
								]
							})] })]
						}, id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onLeave,
					className: "h-12 w-full rounded-2xl border border-danger font-bold text-danger",
					children: "Leave Group"
				})
			]
		})]
	});
}
function SearchView({ query, setQuery, searchBy, setSearchBy, people, groups, onBack, onOpenFilters, onPerson, onGroup }) {
	const showGroups = searchBy === "Groups";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 px-2 py-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						label: "Back",
						onClick: onBack,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: query,
						onChange: (event) => setQuery(event.target.value),
						placeholder: "Search people...",
						className: "lyt-input h-11 flex-1"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						label: "Filters",
						onClick: onOpenFilters,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, {})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-2 overflow-x-auto px-4 py-2",
				children: [
					"Name",
					"Company",
					"Reg No",
					"Groups"
				].map((chip) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "lyt-chip",
					"data-on": searchBy === chip,
					onClick: () => setSearchBy(chip),
					children: chip
				}, chip))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex-1 overflow-y-auto",
				children: showGroups ? groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onGroup(group.id),
					className: "flex w-full items-center gap-3 px-4 py-3 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, { name: group.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-bold",
						children: group.title
					})]
				}, group.id)) : people.map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onPerson(person),
					className: "flex w-full items-center gap-3 px-4 py-3 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, { name: person.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-bold",
						children: person.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-[var(--lyt-muted)]",
						children: searchBy === "Company" ? person.company || "No company listed" : searchBy === "Reg No" ? person.reg : `${person.branch} · ${person.year}`
					})] })]
				}, person.id))
			})
		]
	});
}
function Profile({ dark, setDark, visible, setVisible, altEmail, onBack, go }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopBar, {
			title: "My Profile",
			onBack,
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "size-5" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex-1 space-y-4 overflow-y-auto px-4 py-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "lyt-card p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
							name: me.initials,
							large: true
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl font-extrabold",
							children: "You"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-[var(--lyt-muted)]",
							children: me.bio
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
						className: "mt-4 divide-y divide-[var(--lyt-line)] text-sm",
						children: [
							["Branch", me.branch],
							["State", me.state],
							["City", me.city],
							["Club / Society", me.clubs.join(" · ")]
						].map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between gap-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-[var(--lyt-muted)]",
								children: label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-right font-semibold",
								children: value
							})]
						}, label))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "size-4" }),
					title: "Security & Privacy"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lyt-card divide-y divide-[var(--lyt-line)]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Blocked Users",
							onClick: () => void 0
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Chat Backup",
							onClick: () => go("backup")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Alternative Email",
							hint: altEmail || "Not set — tap to add",
							onClick: () => go("email")
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "size-4" }),
					title: "App Settings"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lyt-card divide-y divide-[var(--lyt-line)]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleRow, {
							label: "Visible on Explore",
							hint: "Others can discover you in Explore",
							on: visible,
							set: setVisible
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleRow, {
							label: "Dark Mode",
							hint: "Switch between light and dark theme",
							on: dark,
							set: setDark
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Notifications",
							onClick: () => go("notifications")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Chat Theme",
							hint: "Customize your chat look",
							onClick: () => go("theme")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Campus News",
							onClick: () => go("news")
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => go("invite"),
					className: "h-12 w-full rounded-2xl bg-violet font-bold text-white",
					children: "Invite anonymously"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "flex h-12 items-center justify-center rounded-2xl bg-danger font-bold text-white",
					children: "Back to website"
				})
			]
		})]
	});
}
function Notifications({ notifs, toggle, onBack }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopBar, {
			title: "Notification Settings",
			onBack
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex-1 space-y-3 overflow-y-auto px-4 py-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lyt-card divide-y divide-[var(--lyt-line)]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-center gap-2 px-4 pt-4 font-bold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-4 text-violet" }), " Notifications"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleRow, {
						label: "Messages",
						hint: "Notify when you get new messages",
						on: notifs.messages,
						set: () => toggle("messages")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleRow, {
						label: "Connections",
						hint: "Notify on new connections and reveals",
						on: notifs.connections,
						set: () => toggle("connections")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleRow, {
						label: "Campus News",
						hint: "Notify when new news is published",
						on: notifs.news,
						set: () => toggle("news")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleRow, {
						label: "Campus Highlights",
						hint: "Nudges for new profiles, news, and groups",
						on: notifs.highlights,
						set: () => toggle("highlights")
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lyt-card divide-y divide-[var(--lyt-line)]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-center gap-2 px-4 pt-4 font-bold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "size-4 text-violet" }), " App Experience"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleRow, {
						label: "App Sound",
						hint: "Play sounds on send and receive",
						on: notifs.sound,
						set: () => toggle("sound")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleRow, {
						label: "App Haptics",
						hint: "Vibrate on interactions",
						on: notifs.haptics,
						set: () => toggle("haptics")
					})
				]
			})]
		})]
	});
}
function ChatTheme({ bubble, setBubble, textSize, setTextSize, onBack }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopBar, {
			title: "Chat Theme",
			onBack
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex-1 space-y-4 overflow-y-auto px-4 py-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lyt-card space-y-2 p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-bold",
							children: "Partner Name"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "w-fit rounded-2xl bg-[var(--lyt-soft)] px-3 py-2 text-sm",
							children: "Hey! What's up?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "ml-auto w-fit rounded-2xl px-3 py-2 text-sm text-white",
							style: { background: bubbleColors[bubble] },
							children: "Not much, you?"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-bold tracking-wide text-[var(--lyt-muted)]",
					children: "PRESETS"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-3 overflow-x-auto",
					children: [
						[
							"default",
							"Default",
							"#7c5cff"
						],
						[
							"midnight",
							"Midnight",
							"#3d2a55"
						],
						[
							"ocean",
							"Ocean",
							"#0f4c6e"
						],
						[
							"forest",
							"Forest",
							"#1c4d34"
						],
						[
							"sunset",
							"Sunset",
							"#7a4324"
						]
					].map(([id, label, color]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setBubble(id),
						className: "grid justify-items-center gap-1 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "size-10 rounded-full border-2",
							style: {
								background: color,
								borderColor: bubble === id ? "var(--lyt-text)" : "transparent"
							}
						}), label]
					}, id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex items-center justify-between gap-3 text-sm font-semibold",
					children: [
						"Text size",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "range",
							min: 13,
							max: 20,
							value: textSize,
							onChange: (event) => setTextSize(Number(event.target.value)),
							className: "accent-violet"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [textSize, "px"] })
					]
				})
			]
		})]
	});
}
function Backup({ backedUp, messages, groups, onBack, onBackup }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopBar, {
			title: "Chat Backup",
			onBack
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm leading-relaxed",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "lyt-card p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex items-center gap-2 font-bold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cloud, { className: "size-4" }), " Backup Status"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2",
							children: ["Google account: ", backedUp ? "This device" : "Not configured"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[var(--lyt-muted)]",
							children: backedUp ? `${messages} messages · ${groups} groups in this preview` : "Last backup: Never"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onBackup,
					className: "h-12 w-full rounded-2xl bg-violet font-bold text-white",
					children: "Back Up Now"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "lyt-card p-4 text-[var(--lyt-muted)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-center gap-2 font-bold text-[var(--lyt-text)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "size-4" }), " About Backup"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2",
						children: "On the phone, chats and media back up to your own Google Drive. This website preview keeps a local copy instead — it never uploads your messages."
					})]
				})
			]
		})]
	});
}
function AltEmail({ emailDraft, setEmailDraft, onBack, onSave }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopBar, {
			title: "Alternative Email",
			onBack
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "px-4 py-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lyt-card p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl font-extrabold",
						children: "Alternative Email"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-[var(--lyt-muted)]",
						children: "Use a personal email to log in to CampusLYT, even without VIT email."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: emailDraft,
						onChange: (event) => setEmailDraft(event.target.value),
						placeholder: "Enter your personal email",
						className: "lyt-input mt-4"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onSave,
						className: "mt-4 ml-auto block font-bold text-violet",
						children: "Send OTP"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-xs text-[var(--lyt-muted)]",
						children: "Preview saves it on this device. The app emails a one-time code."
					})
				]
			})
		})]
	});
}
function Events({ onBack, onConfessions }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopBar, {
			title: "Event Section",
			onBack
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex-1 space-y-3 overflow-y-auto px-4 py-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex items-start gap-2 text-xs text-[var(--lyt-muted)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cloud, { className: "size-4 shrink-0" }), " Live campus events are not included in drive backups."]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onConfessions,
					className: "lyt-card flex w-full items-center gap-3 p-4 text-left",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-12 place-items-center rounded-2xl bg-[#ece6ff] text-violet",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2 font-bold",
								children: ["Campus Confessions ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-full bg-violet px-2 py-0.5 text-[10px] text-white",
									children: "LIVE"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block text-sm text-[var(--lyt-muted)]",
								children: "Post thoughts anonymously with a daily rotating alias."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {})
					]
				}),
				[
					["Campus Radar", "Discover spontaneous hangouts and study spots nearby."],
					["Campus Polls", "Vote on quick daily questions across campus."],
					["11:11 Initiative", "A once-a-day prompt to say the thing you’ve been sitting on."]
				].map(([title, text]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "lyt-card flex items-center gap-3 p-4 opacity-70",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-12 place-items-center rounded-2xl bg-[var(--lyt-soft)]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-2 font-bold",
						children: [
							title,
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full bg-[var(--lyt-soft)] px-2 py-0.5 text-[10px]",
								children: "COMING SOON"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block text-sm text-[var(--lyt-muted)]",
						children: text
					})] })]
				}, title))
			]
		})]
	});
}
function Confessions({ posts, text, setText, onBack, onPost }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopBar, {
				title: "Campus Confessions",
				onBack
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 space-y-3 overflow-y-auto px-4 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-[var(--lyt-muted)]",
					children: "Today’s alias: Quiet Comet. Posts in this preview stay on your device."
				}), posts.map((post) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "lyt-card p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold text-violet",
							children: post.alias
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm leading-relaxed",
							children: post.text
						}),
						post.replies.map((reply) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 rounded-xl bg-[var(--lyt-soft)] px-3 py-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold",
								children: [reply.alias, ": "]
							}), reply.text]
						}, reply.text))
					]
				}, post.id))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "flex gap-2 border-t border-[var(--lyt-line)] p-3",
				onSubmit: (event) => {
					event.preventDefault();
					onPost();
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: text,
					onChange: (event) => setText(event.target.value),
					placeholder: "Confess anonymously",
					className: "lyt-input h-11 flex-1"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: "h-11 rounded-full bg-violet px-4 font-bold text-white",
					children: "Post"
				})]
			})
		]
	});
}
function NewsList({ items, onBack, onOpen }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopBar, {
			title: "Campus News",
			onBack
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex-1 space-y-3 overflow-y-auto px-4 py-4",
			children: [items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => onOpen(item.slug),
				className: "lyt-card block w-full p-4 text-left",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-bold text-violet",
						children: item.category
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 font-bold leading-snug",
						children: item.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-xs text-[var(--lyt-muted)]",
						children: [
							item.upVotes,
							" up · ",
							item.downVotes,
							" down"
						]
					})
				]
			}, item.slug)), !items.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-[var(--lyt-muted)]",
				children: "News is loading…"
			})]
		})]
	});
}
function Article({ item, vote, onVote, onBack }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopBar, {
			title: "Campus News",
			onBack
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "flex-1 overflow-y-auto px-4 py-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid h-40 place-items-center rounded-3xl bg-marker font-display text-4xl font-extrabold text-ink",
					children: "GOOD NEWS"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm font-bold text-violet",
					children: item.category
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onVote("up"),
						className: "lyt-chip",
						"data-on": vote === "up",
						children: ["Up ", item.upVotes]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onVote("down"),
						className: "lyt-chip",
						"data-on": vote === "down",
						children: ["Down ", item.downVotes]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 font-display text-2xl font-extrabold leading-tight",
					children: item.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-[var(--lyt-muted)]",
					children: item.publishedOn
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-[var(--lyt-muted)]",
					children: item.summary
				}),
				item.body.split("\n\n").map((paragraph) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm leading-relaxed",
					children: paragraph
				}, paragraph.slice(0, 24)))
			]
		})]
	});
}
function Invite({ left, email, setEmail, pick, setPick, onBack, onSend }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopBar, {
			title: "Anonymous Invite",
			onBack
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex-1 space-y-3 overflow-y-auto px-4 py-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl font-extrabold",
					children: "Anonymous Invite"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-[var(--lyt-muted)]",
					children: [
						"You have ",
						left,
						" invites remaining today"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: email,
					onChange: (event) => setEmail(event.target.value),
					placeholder: "Their VIT Bhopal email",
					className: "lyt-input"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold",
					children: "Choose a message"
				}),
				inviteTemplates.map((template, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setPick(index),
					className: `w-full rounded-2xl px-3 py-3 text-left text-sm ${pick === index ? "bg-[#ece6ff]" : "bg-[var(--lyt-card)]"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `mr-2 inline-block size-3 rounded-full border ${pick === index ? "bg-violet" : ""}` }), template]
				}, template)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onSend,
					className: "h-12 w-full rounded-full bg-violet font-bold text-white",
					children: "Send Anonymous Invite"
				})
			]
		})]
	});
}
function FilterSheet({ value, setValue, onClose, onApply }) {
	const states = ["All", ...new Set(students.map((student) => student.state))];
	const cities = ["All", ...new Set(students.map((student) => student.city))];
	const fields = [
		{
			key: "club",
			label: "Club",
			options: ["All", ...clubs]
		},
		{
			key: "branch",
			label: "Branch",
			options: ["All", ...branches]
		},
		{
			key: "year",
			label: "Year (Batch)",
			options: ["All", ...years]
		},
		{
			key: "state",
			label: "State",
			options: states
		},
		{
			key: "city",
			label: "City",
			options: cities
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "absolute inset-0 z-30 flex items-end bg-ink/40",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "lyt-card max-h-[85%] w-full overflow-y-auto rounded-t-3xl p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-auto mb-3 h-1 w-10 rounded-full bg-[var(--lyt-line)]" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl font-extrabold",
						children: "Filter Search"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "font-bold text-danger",
						onClick: () => setValue(emptyFilters),
						children: "Reset"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-3",
					children: fields.map((field) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-semibold",
						children: [field.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: value[field.key],
							onChange: (event) => setValue({
								...value,
								[field.key]: event.target.value
							}),
							className: "lyt-input mt-1",
							children: field.options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: option }, option))
						})]
					}, field.key))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onApply,
					className: "mt-4 h-12 w-full rounded-full bg-violet font-bold text-white",
					children: "Apply Filters"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: "mt-2 h-11 w-full font-semibold",
					children: "Close"
				})
			]
		})
	});
}
function Avatar({ name, large = false }) {
	const letter = name.replace(/[^A-Za-z]/g, "").slice(0, 1).toUpperCase() || "C";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `grid shrink-0 place-items-center rounded-full bg-violet font-bold text-white ${large ? "mx-auto size-16 text-xl" : "size-11"}`,
		children: letter
	});
}
function TopBar({ title, onBack, action }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "flex items-center gap-1 border-b border-[var(--lyt-line)] px-2 py-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
				label: "Back",
				onClick: onBack,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "flex-1 font-display text-lg font-extrabold",
				children: title
			}),
			action
		]
	});
}
function IconButton({ label, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-label": label,
		onClick,
		className: "grid size-11 place-items-center",
		children
	});
}
function Row({ label, hint, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		className: "flex w-full items-center justify-between gap-3 px-4 py-3 text-left",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "block font-semibold",
			children: label
		}), hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-xs text-good",
			children: hint
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4 text-[var(--lyt-muted)]" })]
	});
}
function ToggleRow({ label, hint, on, set }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between gap-3 px-4 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "block font-semibold",
			children: label
		}), hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-xs text-[var(--lyt-muted)]",
			children: hint
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			role: "switch",
			"aria-checked": on,
			"aria-label": label,
			onClick: () => set(!on),
			className: `relative h-7 w-12 rounded-full ${on ? "bg-violet" : "bg-zinc-300"}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `absolute top-0.5 size-6 rounded-full bg-white shadow ${on ? "left-5" : "left-0.5"}` })
		})]
	});
}
function SectionLabel({ icon, title }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "flex items-center gap-2 text-sm font-bold text-[var(--lyt-muted)]",
		children: [icon, title]
	});
}
var SplitComponent = CampusApp;
export { SplitComponent as component };
