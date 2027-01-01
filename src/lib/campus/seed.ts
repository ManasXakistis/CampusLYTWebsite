export type Student = {
  id: string;
  name: string;
  reg: string;
  branch: string;
  year: string;
  state: string;
  city: string;
  clubs: string[];
  company: string;
  bio: string;
  initials: string;
};

export type ChatMessage = {
  id: string;
  from: "me" | string;
  text: string;
  time: string;
  replyTo?: string;
  edited?: boolean;
};

export type Thread = {
  id: string;
  title: string;
  kind: "direct" | "group";
  anonymous?: boolean;
  archived?: boolean;
  unread?: number;
  visibility?: "public" | "private" | "official";
  members?: string[];
  description?: string;
  invite?: string;
  creator?: string;
  preview: string;
  messages: ChatMessage[];
};

export const me: Student = {
  id: "me",
  name: "You",
  reg: "23BCE1529",
  branch: "Computer Science",
  year: "2023",
  state: "Madhya Pradesh",
  city: "Bhopal",
  clubs: ["Data Science Club", "Music"],
  company: "",
  bio: "Here for people, projects, and the odd 2 a.m. canteen run.",
  initials: "Y",
};

export const students: Student[] = [
  {
    id: "aanya",
    name: "Aanya Deshmukh",
    reg: "23BCE1042",
    branch: "Computer Science",
    year: "2023",
    state: "Maharashtra",
    city: "Pune",
    clubs: ["Coding", "Design"],
    company: "Intern @ Razorpay",
    bio: "Ships small campus tools. Will trade notes for filter coffee.",
    initials: "A",
  },
  {
    id: "kabir",
    name: "Kabir Menon",
    reg: "22BME0881",
    branch: "Mechanical Engineering",
    year: "2022",
    state: "Kerala",
    city: "Kochi",
    clubs: ["Sports", "Entrepreneurship"],
    company: "Placement cell mentor",
    bio: "Senior who actually replies. Ask me about internships.",
    initials: "K",
  },
  {
    id: "zoya",
    name: "Zoya Qureshi",
    reg: "24BCE2210",
    branch: "Computer Science",
    year: "2024",
    state: "Madhya Pradesh",
    city: "Indore",
    clubs: ["Photography", "Music"],
    company: "",
    bio: "First year. Looking for a jam and a study group.",
    initials: "Z",
  },
  {
    id: "rehan",
    name: "Rehan Iyer",
    reg: "21BCE0177",
    branch: "Computer Science",
    year: "2021",
    state: "Tamil Nadu",
    city: "Chennai",
    clubs: ["Coding", "Competitive Programming"],
    company: "Alumnus · Atlassian",
    bio: "Batch of 2025. Happy to review resumes on weekends.",
    initials: "R",
  },
  {
    id: "mira",
    name: "Mira Kapoor",
    reg: "23BCE1904",
    branch: "Electronics",
    year: "2023",
    state: "Rajasthan",
    city: "Jaipur",
    clubs: ["Design", "Events"],
    company: "",
    bio: "Designs posters for half the clubs. Ask before the deadline.",
    initials: "M",
  },
  {
    id: "dev",
    name: "Dev Sharma",
    reg: "23BCE1497",
    branch: "Computer Science",
    year: "2023",
    state: "Uttar Pradesh",
    city: "Lucknow",
    clubs: ["Gaming", "Coding"],
    company: "",
    bio: "Night owl. Usually in the library or a ranked lobby.",
    initials: "D",
  },
  {
    id: "sara",
    name: "Sara Nair",
    reg: "22BCE0660",
    branch: "Computer Science",
    year: "2022",
    state: "Kerala",
    city: "Trivandrum",
    clubs: ["Data Science Club", "Coding"],
    company: "Intern @ KPMG",
    bio: "Placements this season. Sharing what actually got shortlisted.",
    initials: "S",
  },
  {
    id: "arjun",
    name: "Arjun Patel",
    reg: "24BME1108",
    branch: "Mechanical Engineering",
    year: "2024",
    state: "Gujarat",
    city: "Ahmedabad",
    clubs: ["Sports", "Events"],
    company: "",
    bio: "Football on Sundays. Looking for a hostel team.",
    initials: "AP",
  },
];

export const starterThreads: Thread[] = [
  {
    id: "night-owls",
    title: "Night Owls",
    kind: "group",
    visibility: "public",
    members: ["me", "dev", "mira", "zoya"],
    description: "After-hours study, canteen runs, and nothing that belongs in the official group.",
    invite: "nOwL8kPm2vQx",
    creator: "Dev Sharma",
    preview: "Dev: library closes at 1, who's still in?",
    messages: [
      { id: "m1", from: "dev", text: "library closes at 1, who's still in?", time: "8:32 pm" },
      { id: "m2", from: "mira", text: "me, second floor. bringing the charger.", time: "8:33 pm" },
      { id: "m3", from: "me", text: "save a seat near the window", time: "8:41 pm" },
    ],
  },
  {
    id: "sara-dm",
    title: "Sara Nair",
    kind: "direct",
    preview: "Sara: sending the eligibility note",
    messages: [
      {
        id: "d1",
        from: "sara",
        text: "KPMG shortlist needs 7.5 CGPA and no active backlog. Want the full note?",
        time: "6:12 pm",
      },
      { id: "d2", from: "me", text: "yes please — and is the test online?", time: "6:18 pm" },
    ],
  },
  {
    id: "anon-1",
    title: "Hidden · Maple",
    kind: "direct",
    anonymous: true,
    preview: "Someone wants to connect",
    unread: 1,
    messages: [
      {
        id: "a1",
        from: "hidden",
        text: "Hey — saw you in the coding club thread. Fine if we talk here first?",
        time: "4:02 pm",
      },
    ],
  },
  {
    id: "coding-club",
    title: "Coding Club",
    kind: "group",
    visibility: "official",
    members: ["me", "aanya", "sara", "rehan"],
    description: "Official club room. The name stays put.",
    invite: "club-coding",
    creator: "Coding Club",
    preview: "Aanya: overnight build checklist is up",
    messages: [
      { id: "cc1", from: "aanya", text: "Overnight build checklist is up. Teams of four.", time: "11:05 am" },
      { id: "cc2", from: "sara", text: "I'll bring the problem statements.", time: "11:12 am" },
    ],
  },
];

export const clubs = [
  "Coding",
  "Design",
  "Music",
  "Sports",
  "Photography",
  "Gaming",
  "Entrepreneurship",
  "Competitive Programming",
  "Data Science Club",
  "Events",
];

export const branches = ["Computer Science", "Mechanical Engineering", "Electronics"];
export const years = ["2021", "2022", "2023", "2024"];

export type Confession = {
  id: string;
  alias: string;
  text: string;
  replies: { alias: string; text: string }[];
};

export const starterConfessions: Confession[] = [
  {
    id: "c1",
    alias: "Quiet Lantern",
    text: "The 8 a.m. lecture isn't the problem. The walk from Hostel 4 is.",
    replies: [{ alias: "Paper Plane", text: "Leave at 7:40. I learned the hard way." }],
  },
  {
    id: "c2",
    alias: "Blue Folder",
    text: "Shoutout to the senior who reviewed my resume without making it weird.",
    replies: [],
  },
];

export const fallbackNews = [
  {
    id: 1,
    slug: "kpmg-internship-visit",
    title:
      "KPMG visits VIT Bhopal for internship opportunities; academic eligibility criteria announced",
    summary: "Regarding placements",
    body: "VIT Bhopal has welcomed KPMG for an internship recruitment opportunity, giving eligible students a chance to gain industry exposure with one of the world's leading professional services organizations.\n\nThe internship is aimed at students who meet the published academic criteria. Check the placement cell notice for CGPA, backlog rules, and the test window before you register.",
    category: "General",
    publishedOn: "2026-11-19",
    upVotes: 24,
    downVotes: 1,
  },
  {
    id: 2,
    slug: "coding-club-overnight",
    title: "Coding Club overnight build — Saturday, academic block C",
    summary: "Teams of four, mentors on the floor, pizza at midnight.",
    body: "Coding Club is hosting an overnight build this Saturday. Bring a laptop, a teammate or none, and a problem you actually want to ship.\n\nOfficial club group has the checklist. This is not a placement drive — it's a build night.",
    category: "Clubs",
    publishedOn: "2026-12-02",
    upVotes: 18,
    downVotes: 0,
  },
  {
    id: 3,
    slug: "hostel-fest-lineup",
    title: "Hostel fest lineup drops Friday",
    summary: "Music, football, and the stall map.",
    body: "The hostel fest schedule goes up Friday evening. Football fixtures, open mic slots, and the stall map will be in Campus News — not scattered across five WhatsApp groups.",
    category: "Events",
    publishedOn: "2026-12-08",
    upVotes: 11,
    downVotes: 0,
  },
];

export type NewsItem = (typeof fallbackNews)[number];

export const inviteTemplates = [
  "Hey! Someone special at VIT Bhopal is thinking about you",
  "You've got an anonymous admirer at VIT Bhopal",
  "Someone from VIT Bhopal wants to connect with you",
  "A mystery person at VIT Bhopal wants to know you better",
];

export function studentById(id: string) {
  if (id === "me") return me;
  return students.find((s) => s.id === id);
}
