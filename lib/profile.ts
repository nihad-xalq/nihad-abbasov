export const profile = {
  name: "Nihad Abbasov",
  email: "nihad.abbasov.work@gmail.com",
  phoneDisplay: "+994 77 537 11 65",
  phoneHref: "tel:+994775371165",
  github: "https://github.com/nihad-abbasov",
  githubLabel: "github.com/nihad-abbasov",
  linkedin: "https://www.linkedin.com/in/nihad-abbasov-dev",
  linkedinLabel: "linkedin.com/in/nihad-abbasov-dev",
} as const;

export const skillGroups = [
  {
    id: "core",
    items: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "HTML5",
      "CSS3",
      "Tailwind",
      "next-intl",
    ],
  },
  {
    id: "state",
    items: ["Redux", "Jotai", "TanStack", "GraphQL", "React Hook Form"],
  },
  {
    id: "tools",
    items: ["Jest", "Git", "CI/CD", "SEO"],
  },
] as const;

export const projectOrder = [
  "casco-plus",
  "saglam-yasha",
  "hypertitan",
  "keyword-alchemist",
] as const;

export type ProjectSlug = (typeof projectOrder)[number];

export const projectMeta: Record<
  ProjectSlug,
  { url: string; domain: string; stack: string[]; image?: { src: string; width: number; height: number } }
> = {
  "casco-plus": {
    url: "https://cascoplus.xalqsigorta.az",
    domain: "cascoplus.xalqsigorta.az",
    image: { src: "/work/casco-plus.jpg", width: 1024, height: 716 },
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "next-intl",
      "React Hook Form",
      "Jotai",
      "Tailwind",
      "CI/CD",
    ],
  },
  "saglam-yasha": {
    url: "https://saglamyasha.xalqsigorta.az",
    domain: "saglamyasha.xalqsigorta.az",
    image: { src: "/work/saglam-yasha.png", width: 928, height: 805 },
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "next-intl",
      "React Hook Form",
      "Jotai",
      "Tailwind",
      "CI/CD",
    ],
  },
  hypertitan: {
    url: "https://hypertitan.az",
    domain: "hypertitan.az",
    image: { src: "/work/hypertitan.jpg", width: 1024, height: 533 },
    stack: ["Next.js", "Tailwind"],
  },
  "keyword-alchemist": {
    url: "https://keyword-alchemist.vercel.app",
    domain: "keyword-alchemist.vercel.app",
    image: { src: "/work/keyword-alchemist.jpg", width: 1024, height: 576 },
    stack: [],
  },
};

export function isProjectSlug(value: string): value is ProjectSlug {
  return projectOrder.includes(value as ProjectSlug);
}
