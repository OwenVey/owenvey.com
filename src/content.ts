// Everything you'll want to edit lives here.
// Lines marked PLACEHOLDER are stand-ins: swap them for the real thing.

export const site = {
  name: "Owen Vey",
  // Shown in the browser tab and as the search result headline
  title: "Owen Vey — Software Engineer",
  jobTitle: "Software Engineer",
  url: "https://owenvey.com/",
  // PLACEHOLDER: meta description for search results and link previews
  description: "Owen Vey is a software engineer who builds fast, simple websites and web apps with clean UX.",
  // Link preview image (1200×630). Regenerate it if your name, bio or photo change.
  ogImage: "/og.png",
  ogImageAlt: "Owen Vey, software engineer building fast, simple websites and web apps.",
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
export const resume = { href: "/resume.pdf", filename: "Owen Vey Resume.pdf" };

// Newest first. `summary` is one or two sentences: what you built and what it changed.
// `logo` is a single-color SVG in public/images/logos, used as a mask and tinted with CSS: `brand`-colored
// on a white tile in light mode, white on a `brand`-colored tile in dark mode.
export const experience = [
  {
    company: "Mutual of Omaha",
    logo: "/images/logos/mutual-of-omaha-emblem.svg",
    brand: "#003a70",
    role: "Software Engineer", // PLACEHOLDER: your actual title
    start: "2025", // PLACEHOLDER: start year
    end: "Now",
    // PLACEHOLDER: what you work on there
    summary: "Building web experiences for one of the country's best-known insurers.",
  },
  {
    company: "VF Corporation",
    logo: "/images/logos/vf.svg",
    brand: "#000000",
    role: "Senior Front End Developer",
    start: "2022",
    end: "2025", // PLACEHOLDER: confirm end year
    summary:
      "Built the white-label Nuxt platform behind vans.com, thenorthface.com, and timberland.com. Moved it from Nuxt 2 to Nuxt 3 and set up the A/B testing that added millions in revenue.",
  },
  {
    company: "Kohl's",
    logo: "/images/logos/kohls.svg",
    brand: "#860035",
    role: "Software Engineer",
    start: "2018",
    end: "2022",
    summary:
      "Built a Vue component library, a tool that cut call times for credit agents, and automation apps that saved $15M in labor. Cut deploy times by 60%.",
  },
];

// `href` is the live site. `tags` are the main tools, kept to two or three.
// `image` is a screenshot in public/images/projects, about 640px wide.
export const projects = [
  {
    name: "Flip 7",
    description: "A real-time multiplayer card game for up to 16 players. Share a link and start playing, no account needed.",
    href: "https://flip7.owenvey.com",
    image: "/images/projects/flip7.jpg",
    imageAlt: "The Flip 7 title above a fan of five cards on green felt",
    tags: ["SolidJS", "Cloudflare", "WebSockets"],
  },
  {
    name: "Watchly",
    description: "Find your next movie or show, with deep filters for genre, rating, runtime, and where to stream it.",
    href: "https://watchly.owenvey.com",
    image: "/images/projects/watchly.jpg",
    imageAlt: "A grid of movie posters from Watchly's discovery page",
    tags: ["React", "TanStack", "Tailwind"],
  },
  {
    name: "Palwiz",
    description: "Stats, items, and abilities for everything in Palworld.",
    href: "https://palwiz.vercel.app",
    image: "/images/projects/palwiz.jpg",
    imageAlt: "A grid of Pal portraits from Palwiz, each with its stats",
    tags: ["Next.js", "React", "Tailwind"],
  },
];

// `icon` is any Iconify name from an installed set, e.g. "tabler:world" or "tabler:brand-x" (browse at tabler.io/icons)
export const links = [
  { label: "GitHub", href: "https://github.com/OwenVey", icon: "tabler:brand-github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/owenvey", icon: "tabler:brand-linkedin" },
] as const;
