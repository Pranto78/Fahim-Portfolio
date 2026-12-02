// =========================================================================
// DEFAULT CONTENT — the portfolio's current hardcoded content, in the shape
// remoteControl expects (lib/content/types.ts). Read-only: it only reads the
// existing data files, so the live site is unaffected.
// Served to remoteControl by GET /api/control/defaults.
// =========================================================================
import { THEME } from "@/config/theme.config";
import { PERSON, PERSONAL } from "@/data/person";
import { SKILLS, NAV } from "@/data/skills";
import { PROJECTS, type ProjectTech } from "@/data/projects";
import type { Content, SkillItem, EducationItem } from "./types";

// Skill name → [stable id, icon key from the shared icon registry].
const SKILL_KEYS: Record<string, [string, string]> = {
  JavaScript: ["javascript", "SiJavascript"],
  TypeScript: ["typescript", "SiTypescript"],
  "React.js": ["react", "SiReact"],
  "Next.js": ["nextjs", "SiNextdotjs"],
  "React Native": ["react-native", "SiReact"],
  Expo: ["expo", "SiExpo"],
  "Tailwind CSS": ["tailwind", "SiTailwindcss"],
  NativeWind: ["nativewind", ""],
  HTML: ["html", "SiHtml5"],
  CSS: ["css", "SiCss"],
  "Node.js": ["nodejs", "SiNodedotjs"],
  NestJS: ["nestjs", "SiNestjs"],
  Express: ["express", "SiExpress"],
  MongoDB: ["mongodb", "SiMongodb"],
  PostgreSQL: ["postgresql", "SiPostgresql"],
  MySQL: ["mysql", "SiMysql"],
  "Redux Toolkit": ["redux-toolkit", "SiRedux"],
  "RTK Query": ["rtk-query", "SiRedux"],
  Docker: ["docker", "SiDocker"],
  Git: ["git", "SiGit"],
  "C#": ["csharp", "TbBrandCSharp"],
  Java: ["java", "FaJava"],
  "C++": ["cpp", "SiCplusplus"],
};

const skills: SkillItem[] = [
  ...SKILLS.map((s) => {
    const [id, icon] = SKILL_KEYS[s.name] ?? [s.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"), ""];
    return { id, name: s.name, icon, iconUrl: "", mono: s.mono ?? "", color: s.color, note: s.note, showInSkills: true };
  }),
  // Used on project cards only — not in the Skills marquee.
  { id: "vite", name: "Vite", icon: "SiVite", iconUrl: "", mono: "", color: "#A855F7", note: "", showInSkills: false },
  { id: "firebase", name: "Firebase", icon: "SiFirebase", iconUrl: "", mono: "", color: "#FFCA28", note: "", showInSkills: false },
];

// Project card logos (visualStack) → skill ids above.
const STACK_IDS: Record<ProjectTech, string> = {
  react: "react",
  "react-native": "react-native",
  typescript: "typescript",
  vite: "vite",
  expo: "expo",
  node: "nodejs",
  express: "express",
  redux: "redux-toolkit",
  mongodb: "mongodb",
  firebase: "firebase",
};

const HOBBY_ICONS: Record<string, [string, string]> = {
  "Traveling & exploring": ["LuPlaneTakeoff", THEME.cyan],
  "Building side projects": ["LuCodeXml", THEME.violet],
  "Exploring new web/AI tech": ["LuBrainCircuit", THEME.green],
  Football: ["FaFutbol", "#4ADE80"],
  Gaming: ["LuGamepad2", "#A78BFA"],
  Movies: ["LuClapperboard", "#FB7185"],
  "TV Series": ["LuTv", "#60A5FA"],
  Anime: ["SiCrunchyroll", "#F47521"],
};

const s = PERSON.schooling;
const education: EducationItem[] = [
  {
    id: "bsc-cse",
    title: "BSc in Computer Science & Engineering",
    institution: "American International University-Bangladesh (AIUB)",
    date: "Expected 2026",
    note: "Coursework: DSA, DBMS, OOP, Web Engineering, Software Engineering.",
    level: "university",
    showOnSite: true,
    result: "",
  },
  {
    id: "web-dev-course",
    title: "Complete Web Development Course",
    institution: "Programming Hero",
    date: "Jun 2025 – Feb 2026",
    note: "Full-stack: HTML, CSS, JS, React, Node, MongoDB. 10+ projects.",
    level: "certification",
    showOnSite: true,
    result: "",
  },
  // School background — AI-only, never on the timeline.
  { id: "hsc", title: s.college.degree, institution: s.college.name, date: "", note: "", level: "college", showOnSite: false, result: s.college.gpa },
  ...s.highSchool.degrees.map((d) => ({
    id: d.name.split(" ")[0].toLowerCase(),
    title: d.name,
    institution: s.highSchool.name,
    date: "",
    note: "",
    level: "high-school" as const,
    showOnSite: false,
    result: d.gpa,
  })),
  { id: "psc", title: s.elementary.degree, institution: s.elementary.name, date: "", note: s.elementary.note, level: "elementary", showOnSite: false, result: s.elementary.gpa },
];

export function getDefaultContent(): Content {
  return {
    branding: {
      siteTitle: "MD. Fahim Shahriyar Pranto — Software Engineer",
      siteDescription:
        "Software Engineer at Octopi Digital. Web & mobile products in React, React Native and Node. Ask the AI assistant anything.",
      logoUrl: "",
      faviconUrl: "",
      heroImageUrl: "",
      aboutImageUrl: "",
    },
    theme: {
      cyan: THEME.cyan,
      violet: THEME.violet,
      green: THEME.green,
      text: THEME.text,
      muted: THEME.muted,
      heading: THEME.heading,
      bgSoft: THEME.bgSoft,
      navy: THEME.navy,
      deep: THEME.deep,
      steel: THEME.steel,
      ice: THEME.ice,
      snow: THEME.snow,
      gradMid: "#7FA8C9",
      fillMid: "#2F5F88",
    },
    profile: {
      name: PERSON.name,
      role: PERSON.role,
      team: PERSON.team,
      empId: PERSON.empId,
      company: PERSON.company,
      companyUrl: PERSON.companyUrl,
      location: PERSON.location,
      email: PERSON.email,
      emailAlt: PERSON.emailAlt,
      phone: PERSON.phone,
      linkedin: PERSON.linkedin,
      github: PERSON.github,
      instagram: PERSON.instagram,
      facebook: PERSON.facebook,
      cv: PERSON.cv,
      oldPortfolio: PERSON.oldPortfolio,
      languages: PERSON.languages,
      interests: PERSON.interests,
      personality: PERSON.personality,
      bucketList: [...PERSON.bucketList],
      hobbies: PERSON.hobbies.map((label) => {
        const [icon, color] = HOBBY_ICONS[label] ?? ["", THEME.cyan];
        return { label, icon, color };
      }),
    },
    text: {
      nav: NAV.map((n) => ({ ...n })),
      hero: {
        statusLabel: "Available",
        introWithGreeting: ["Hello, I'm Fahim", "Nice to meet you", "Welcome to my web"],
        introDirect: ["I'm Fahim", "Nice to meet you", "Welcome to my web"],
        tagline:
          "I build web & mobile products end-to-end — React, React Native and Node — from CRM platforms to telehealth and AI wellness apps.",
        primaryCta: "View Projects",
        secondaryCta: "View CV",
        stats: [],
      },
      about: {
        eyebrow: "About",
        heading: "Who I am",
        bio: "My name is {name}. I'm a {role} on the Technology Team at {company}, building production web and mobile apps. My day-to-day spans React/Next on the web, React Native on mobile, and Node/Express APIs — with a current focus on secure, role-based backend systems.",
        infoRows: [
          { icon: "LuBriefcase", label: "Octopi Digital —  Software Engineer" },
          { icon: "LuMapPin", label: PERSON.location },
          { icon: "LuGraduationCap", label: "BSc in CSE, AIUB (expected 2026)" },
        ],
        hobbiesTitle: "Hobbies",
        personalProjectsTitle: "Personal Projects",
      },
      skills: { eyebrow: "Stack", heading: "Skills & Tools" },
      projects: {
        eyebrow: "Work",
        heading: "Projects I contributed at Octopi",
        askAiCta: "Want to know about a project? Ask the AI",
        dragHint: "Drag a project card into the chat to talk about it",
      },
      education: { eyebrow: "Background", heading: "Education & Learning" },
      contact: { eyebrow: "Contact", heading: "Let's build something" },
      footer: { tagline: "Let's build something.", copyright: `${PERSON.name}. Built with Next.js.` },
    },
    skills,
    projects: PROJECTS.map((p) => ({
      id: p.id,
      name: p.name,
      tag: p.tag,
      blurb: p.blurb,
      highlights: [...p.highlights],
      stack: p.visualStack.map((t) => STACK_IDS[t]),
      unique: p.unique,
      stackDetails: p.stack,
      state: p.state,
      auth: p.auth,
      db: p.db,
      extra: p.extra,
      role: p.role,
    })),
    personal: PERSONAL.map((p) => ({
      id: p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
      name: p.name,
      desc: p.desc,
      github: p.github,
      live: p.live ?? "",
    })),
    education,
    ai: { toneNotes: "", context: [] },
  };
}
