import flip7 from './assets/projects/flip7.png';
import palwiz from './assets/projects/palwiz.png';
import watchly from './assets/projects/watchly.jpg';

// Everything you'll want to edit lives here.

export const site = {
  name: 'Owen Vey',
  // Shown in the browser tab and as the search result headline
  title: 'Owen Vey — Front End Developer',
  // Headline under link previews. No " — " here: iMessage drops the part that matches the site
  // name around a separator, which left the bubble saying only "Front End Developer".
  ogTitle: 'Owen Vey, Front End Developer',
  jobTitle: 'Front End Developer',
  url: 'https://owenvey.com/',
  // Meta description for search results and link previews
  description:
    'Owen Vey is a front end developer who builds fast, simple websites and web apps with clean UX.',
  // Link preview image (1200×630). If your name, bio or photo change, edit scripts/og-image.html
  // and run `pnpm og`.
  // Keep it under about 300 KB, or WhatsApp won't show it.
  ogImage: '/og.jpg',
  ogImageAlt: 'Owen Vey, front end developer building fast, simple websites and web apps.',
};

export const intro = {
  // The word in `highlight` gets the orange marker underline.
  greeting: "Hi, I'm",
  highlight: 'Owen',
  // One or two sentences about you
  bio: 'Web developer at heart. I build fast, simple interfaces with clean UX, and I sweat the small details that make a site feel effortless to use.',
};

export const email = 'owen.vey@gmail.com';

// Drop your résumé PDF at public/resume.pdf. `filename` is what it saves as when downloaded.
// Set the PDF's title and author when exporting it, because Google shows them in search results.
export const resume = { href: '/resume.pdf', filename: 'Owen Vey Resume.pdf' };

export const education = {
  school: 'UW–Platteville',
  degree: 'B.S. in Software Engineering',
  logo: '/images/logos/uw-platteville.svg',
  brand: '#F37424',
  start: '2015',
  end: '2019',
  summary:
    'Studied data structures, algorithms, and software design. In my project courses, I took software from an initial design through implementation and testing.',
};

// Newest first. `summary` is one or two sentences: what you built and what it changed.
// `logo` is a single-color SVG in public/images/logos, used as a mask and tinted with CSS: `brand`-colored
// on a white tile in light mode, white on a `brand`-colored tile in dark mode.
export const experience = [
  {
    company: 'Mutual of Omaha',
    logo: '/images/logos/mutual-of-omaha-emblem.svg',
    brand: '#003a70',
    role: 'Front End Developer',
    start: '2025',
    end: 'Now',
    summary:
      'Building tools that give brokers and underwriters one place to do work that used to be spread across older systems and notes. I also lead updates to several Vue apps, adding data caching and making their styles consistent with our design system.',
  },
  {
    company: 'VF Corporation',
    logo: '/images/logos/vf.svg',
    brand: '#000000',
    role: 'Senior Front End Developer',
    start: '2022',
    end: '2025',
    summary:
      'Worked on the shared web platform for Vans and The North Face, moved it from Nuxt 2 to Nuxt 3, and fixed issues with keyboard navigation and screen readers. The A/B tests I built helped bring in millions in additional revenue.',
  },
  {
    company: "Kohl's",
    logo: '/images/logos/kohls.svg',
    brand: '#860035',
    role: 'Software Engineer',
    start: '2018',
    end: '2022',
    summary:
      'Built a workflow editor and scheduler that replaced manual steps and saved $15 million in labor costs. I also built a shared Vue component library, made customer records easier for credit agents to find, and cut deployment times by 60%.',
  },
];

// `href` is the live site. `tags` are the main tools, kept to two or three.
// `image` is a screenshot in src/assets/projects, imported above: any 16:10 PNG or JPEG of at least 320×200
// (2× the 160px thumbnail). Astro resizes it and builds the AVIF, WebP and JPEG versions. It's decorative:
// the project's link is named by its text, so the screenshot gets no alt text.
export const projects = [
  {
    name: 'Flip 7',
    description:
      'A real-time multiplayer card game for up to 16 players, with invite links, bots, and spectator mode. No account needed.',
    href: 'https://flip7.owenvey.com',
    image: flip7,
    tags: ['SolidJS', 'Cloudflare', 'WebSockets'],
  },
  {
    name: 'Watchly',
    description:
      'Find your next movie or show with advanced filters, search across categories, and ratings from TMDB and OMDb.',
    href: 'https://watchly.owenvey.com',
    image: watchly,
    tags: ['React', 'TanStack', 'Tailwind'],
  },
  {
    name: 'Palwiz',
    description: 'Stats, items, and abilities for everything in Palworld.',
    href: 'https://palwiz.vercel.app',
    image: palwiz,
    tags: ['Next.js', 'React', 'Tailwind'],
  },
];

// `icon` is any Iconify name from an installed set, e.g. "tabler:world" or "tabler:brand-x" (browse at tabler.io/icons)
export const links = [
  { label: 'GitHub', href: 'https://github.com/OwenVey', icon: 'tabler:brand-github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/owenvey', icon: 'tabler:brand-linkedin' },
] as const;
