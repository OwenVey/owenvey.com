// Everything you'll want to edit lives here.
// Lines marked PLACEHOLDER are stand-ins: swap them for the real thing.

export const site = {
  name: "Owen Vey",
  // Shown in the browser tab and as the search result headline
  title: "Owen Vey — Front End Developer",
  // Headline under link previews. No " — " here: iMessage drops the part that matches the site
  // name around a separator, which left the bubble saying only "Front End Developer".
  ogTitle: "Owen Vey, Front End Developer",
  jobTitle: "Front End Developer",
  url: "https://owenvey.com/",
  // PLACEHOLDER: meta description for search results and link previews
  description: "Owen Vey is a front end developer who builds fast, simple websites and web apps with clean UX.",
  // Link preview image (1200×630). If your name, bio or photo change, edit scripts/og-image.html
  // and run `pnpm og`.
  // Keep it under about 300 KB, or WhatsApp won't show it.
  ogImage: "/og.jpg",
  ogImageAlt: "Owen Vey, front end developer building fast, simple websites and web apps.",
};

export const intro = {
  // The word in `highlight` gets the orange marker underline.
  greeting: "Hi, I'm",
  highlight: "Owen",
  // PLACEHOLDER: one or two sentences about you
  bio: "Web developer at heart. I build fast, simple interfaces with clean UX, and I sweat the small details that make a site feel effortless to use.",
};

export const email = "owen.vey@gmail.com";

// Drop your résumé PDF at public/resume.pdf. `filename` is what it saves as when downloaded.
// Set the PDF's title and author when exporting it, because Google shows them in search results.
export const resume = { href: "/resume.pdf", filename: "Owen Vey Resume.pdf" };

// Newest first. `summary` is one or two sentences: what you built and what it changed.
// `logo` is a single-color SVG in public/images/logos, used as a mask and tinted with CSS: `brand`-colored
// on a white tile in light mode, white on a `brand`-colored tile in dark mode.
export const experience = [
  {
    company: "Mutual of Omaha",
    logo: "/images/logos/mutual-of-omaha-emblem.svg",
    brand: "#003a70",
    role: "Front End Developer",
    start: "2025",
    end: "Now",
    summary:
      "Leading the modernization of six Vue 3 apps with Pinia Colada, Tailwind, and OpenAPI-generated clients, and building tools that give brokers and underwriters one fast place to work.",
  },
  {
    company: "VF Corporation",
    logo: "/images/logos/vf.svg",
    brand: "#000000",
    role: "Senior Front End Developer",
    start: "2022",
    end: "2025",
    summary:
      "Built the shared Nuxt platform behind vans.com and thenorthface.com, migrated it from Nuxt 2 to Nuxt 3, and fixed its accessibility audit findings. My A/B tests helped add millions in revenue.",
  },
  {
    company: "Kohl's",
    logo: "/images/logos/kohls.svg",
    brand: "#860035",
    role: "Software Engineer",
    start: "2018",
    end: "2022",
    summary:
      "Built a workflow automation platform with a visual editor that saved $15M in labor, a shared Vue component library, and an app that cut call times for credit agents. Cut deploy times by 60%.",
  },
];

// `href` is the live site. `tags` are the main tools, kept to two or three.
// `image` is a screenshot's path in public/images/projects without the extension: each one is saved as
// .avif, .webp and .jpg at 320×200 (2× the 160px thumbnail).
export const projects = [
  {
    name: "Flip 7",
    description: "A real-time multiplayer card game for up to 16 players, with invite links, bots, and spectator mode. No account needed.",
    href: "https://flip7.owenvey.com",
    image: "/images/projects/flip7",
    imageAlt: "The Flip 7 title above a fan of five cards on green felt",
    tags: ["SolidJS", "Cloudflare", "WebSockets"],
  },
  {
    name: "Watchly",
    description: "Find your next movie or show with advanced filters, search across categories, and ratings from TMDB and OMDb.",
    href: "https://watchly.owenvey.com",
    image: "/images/projects/watchly",
    imageAlt: "A grid of movie posters from Watchly's discovery page",
    tags: ["React", "TanStack", "Tailwind"],
  },
  {
    name: "Palwiz",
    description: "Stats, items, and abilities for everything in Palworld.",
    href: "https://palwiz.vercel.app",
    image: "/images/projects/palwiz",
    imageAlt: "A grid of Pal portraits from Palwiz, each with its stats",
    tags: ["Next.js", "React", "Tailwind"],
  },
];

// `icon` is any Iconify name from an installed set, e.g. "tabler:world" or "tabler:brand-x" (browse at tabler.io/icons)
export const links = [
  { label: "GitHub", href: "https://github.com/OwenVey", icon: "tabler:brand-github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/owenvey", icon: "tabler:brand-linkedin" },
] as const;
