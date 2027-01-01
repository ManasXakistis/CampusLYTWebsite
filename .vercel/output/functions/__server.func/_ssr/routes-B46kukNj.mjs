import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { D as ArrowRight, b as IdCard, c as Shield, g as MessageCircle, i as UsersRound, l as Share2, m as Newspaper, r as Users, x as GraduationCap } from "../_libs/lucide-react.mjs";
import { a as StoreLink, i as Site, o as playStoreHref } from "./chrome-2xxfxGPh.mjs";
import { i as Route$12 } from "./router-CPAUtsxW.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-B46kukNj.js
var import_jsx_runtime = require_jsx_runtime();
var problems = [
	["Finding the right people", "Your batch is huge. Branch, hometown, and clubs shouldn’t be guesswork."],
	["Meeting seniors", "The person who already solved your problem is one floor away."],
	["Connecting with alumni", "Alumni want to help. There just isn’t a campus-native way to reach them."],
	["Discovering communities", "Clubs exist. Finding them still happens by word of mouth."],
	["Staying updated", "News lives across ten chats, three boards, and one forgotten page."],
	["Organized conversation", "What matters gets buried in a group that never stops buzzing."]
];
var features = [
	{
		title: "Discover people",
		text: "Filter by club, branch, batch, state, and city.",
		icon: Users
	},
	{
		title: "Anonymous or direct",
		text: "Connect quietly first, or with your name from the start.",
		icon: MessageCircle
	},
	{
		title: "Seniors & alumni",
		text: "Ask someone who has already done the course, club, or internship.",
		icon: GraduationCap
	},
	{
		title: "Smart profiles",
		text: "Branch, year, bio, clubs, company, and a shareable link.",
		icon: IdCard
	},
	{
		title: "Groups that stay put",
		text: "Public, private, and official club groups with roles and invite links.",
		icon: UsersRound
	},
	{
		title: "Campus news",
		text: "Published stories with reactions — not a screenshot in a chat.",
		icon: Newspaper
	},
	{
		title: "Profile sharing",
		text: "One link, with a preview that works outside campus too.",
		icon: Share2
	},
	{
		title: "Privacy controls",
		text: "Block, report, hide from Explore, and a recovery email.",
		icon: Shield
	}
];
var steps = [
	[
		"01",
		"Verify with VIT email",
		"Sign in with your VIT Bhopal Google account. Add a recovery email if you want a backup."
	],
	[
		"02",
		"Discover your campus",
		"Swipe or search. Filter by branch, year, club, or city."
	],
	[
		"03",
		"Talk, join, stay current",
		"Direct chats, groups, confessions, and the news desk — one app."
	]
];
var quotes = [
	[
		"I found my project team in a community. That would have taken a semester otherwise.",
		"Ananya R.",
		"Final year, Computer Science"
	],
	[
		"Messaged a senior about internships. That chat turned into a referral.",
		"Rohit K.",
		"Second year, Mechanical"
	],
	[
		"One place for juniors who actually want advice, not a broadcast group.",
		"Meera S.",
		"Alumna, 2022"
	]
];
var shots = [
	["/media/Explore.jpeg", "Explore"],
	["/media/Profile.jpg", "Profile"],
	["/media/Chat.jpg", "Chat"],
	["/media/News (2).jpg", "News"]
];
function HomePage({ news }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative overflow-hidden bg-navy text-cream",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "pointer-events-none absolute inset-0 opacity-40",
					style: {
						backgroundImage: "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
						backgroundSize: "42px 42px"
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative mx-auto flex max-w-6xl flex-col items-center px-4 pb-6 pt-16 text-center md:pt-24",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/logo.png",
							alt: "CampusLYT logo",
							className: "size-24 rounded-3xl object-contain"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "mt-6 text-5xl font-extrabold md:text-7xl",
							children: ["Campus", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-violet",
								children: "LYT"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-lg text-cream/80",
							children: "Enjoy your life"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-lg text-cream/90",
							children: "Stay anonymous. Find your vibe."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-4 h-1 w-12 rounded-full bg-violet" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 max-w-xl text-base leading-relaxed text-cream/70",
							children: "Your campus. Your network. Students, seniors, alumni, clubs, and the noticeboard — exclusive to VIT Bhopal."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex w-full max-w-3xl flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/app",
								className: "inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-violet px-6 text-base font-bold text-white sm:w-auto",
								children: ["Explore preview ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoreLink, {
								className: "inline-flex h-12 w-full items-center justify-center whitespace-nowrap rounded-full border border-white/30 px-6 text-base font-bold sm:w-auto",
								children: "Get the app"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-5 flex items-center gap-2 text-sm text-cream/70",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-sm bg-good" }), " Exclusive to VIT Bhopal students"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					className: "wave text-cream",
					viewBox: "0 0 1440 90",
					preserveAspectRatio: "none",
					"aria-hidden": "true",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						fill: "currentColor",
						d: "M0 40c120 30 240 50 420 40 180-10 260-50 460-46 180 4 280 40 400 36 80-3 130-16 160-24V90H0Z"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						fill: "#6a4df0",
						opacity: "0.35",
						d: "M0 62c180 20 320 28 520 10 220-20 360-8 560 6 160 12 260 8 360-4v16H0Z"
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-hidden bg-ink py-3 text-cream",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "ticker font-display text-lg font-bold",
				children: Array.from({ length: 2 }).map((_, copy) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-8 pr-8",
					children: [
						"Discover people",
						"Anonymous chats",
						"Official clubs",
						"Campus news",
						"Confessions",
						"Seniors & alumni",
						"Group invites",
						"Identity reveal"
					].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-8",
						children: [item, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-marker",
							children: "·"
						})]
					}, `${copy}-${item}`))
				}, copy))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-4 py-16",
			id: "inside",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-hand text-3xl text-violet-deep",
					children: "The gap"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1 max-w-3xl text-3xl font-extrabold leading-tight md:text-4xl",
					children: "Campus life is more connected than ever. So why does everyone still feel disconnected?"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
					children: problems.map(([title, text], index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: `rounded-2xl border-2 border-ink bg-paper p-5 shadow-[4px_4px_0_#16132b] ${index % 3 === 1 ? "bg-marker/70" : ""}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-lg font-bold",
							children: title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed text-muted",
							children: text
						})]
					}, title))
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-paper",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-4 py-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-hand text-3xl text-violet-deep",
						children: "Inside the app"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-1 text-3xl font-extrabold md:text-4xl",
						children: "Built for how this campus actually works"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
						children: features.map(({ title, text, icon: Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "rounded-2xl border border-line bg-cream p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5 text-violet-deep" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-3 text-lg font-bold",
									children: title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm leading-relaxed text-muted",
									children: text
								})
							]
						}, title))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/features",
						className: "mt-6 inline-flex items-center gap-2 font-bold text-violet-deep",
						children: ["All features ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-4 py-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-end justify-between gap-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-hand text-3xl text-violet-deep",
					children: "On your phone"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1 text-3xl font-extrabold",
					children: "The same screens. Now in the browser."
				})] })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 flex gap-4 overflow-x-auto pb-2",
				children: shots.map(([src, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
					className: "w-44 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src,
						alt: `${label} screen in CampusLYT`,
						className: "h-80 w-full rounded-3xl border border-line object-cover object-top shadow-md"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
						className: "mt-2 text-center text-sm font-semibold",
						children: label
					})]
				}, label))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-navy text-cream",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-3",
				children: steps.map(([n, title, text]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-hand text-4xl text-marker",
						children: n
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-2 text-2xl font-bold",
						children: title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm leading-relaxed text-cream/70",
						children: text
					})
				] }, n))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-4 py-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-hand text-3xl text-violet-deep",
					children: "Campus desk"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1 text-3xl font-extrabold",
					children: "News that isn’t stuck in a chat"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/news",
					className: "font-bold text-violet-deep",
					children: "All stories"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid gap-4 md:grid-cols-3",
				children: news.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/news/$slug",
					params: { slug: item.slug },
					className: "flex flex-col rounded-2xl border border-line bg-paper p-5 hover:-translate-y-0.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold uppercase tracking-wide text-violet-deep",
							children: item.category
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-2 text-lg font-bold leading-snug",
							children: item.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 flex-1 text-sm text-muted",
							children: item.summary
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 text-xs text-muted",
							children: [
								item.upVotes,
								" up · ",
								item.downVotes,
								" down"
							]
						})
					]
				}, item.slug))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-paper",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto grid max-w-6xl gap-4 px-4 py-16 md:grid-cols-3",
				children: quotes.map(([quote, name, role]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
					className: "rounded-2xl border-2 border-ink bg-cream p-5 shadow-[4px_4px_0_#16132b]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-base leading-relaxed",
						children: [
							"“",
							quote,
							"”"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
						className: "mt-4 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-bold",
							children: name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-muted",
							children: role
						})]
					})]
				}, name))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mx-auto max-w-6xl px-4 py-16",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid items-center gap-8 overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#efe9ff] to-[#f7f4ee] p-6 md:grid-cols-2 md:p-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-bold text-violet-deep",
						children: "CampusLYT"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 text-4xl font-extrabold leading-tight",
						children: "Every batch. Every branch. One app."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-md text-muted",
						children: "Look around in the browser preview, or get the Android app when the Play Store link is live."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoreLink, {
						wrapClassName: "items-start",
						className: "mt-6 inline-flex h-12 items-center rounded-full bg-violet px-6 font-bold text-white",
						children: "Google Play"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted",
						children: playStoreHref() ? "Made for VIT Bhopal students." : "Made for VIT Bhopal students. The Play Store listing is not linked yet."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/media/poster.jpg",
					alt: "CampusLYT poster: Every batch. Every branch. One app.",
					className: "mx-auto w-full max-w-sm rounded-3xl border border-line object-cover"
				})]
			})
		})
	] });
}
function Home() {
	const { news } = Route$12.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Site, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomePage, { news }) });
}
export { Home as component };
