// Everything you'll want to edit lives here.
// Lines marked PLACEHOLDER are stand-ins: swap them for the real thing.

export const site = {
  name: "Owen Vey",
  // Shown in the browser tab and as the search result headline
  title: "Owen Vey — Software Engineer",
  jobTitle: "Software Engineer",
  url: "https://owenvey.com/",
  // PLACEHOLDER: meta description for search results and link previews
  description: "Owen Vey is a software engineer building web and iOS apps that feel good to use.",
  // Link preview image (1200×630). Regenerate it if your name, bio or photo change.
  ogImage: "/og.png",
  ogImageAlt: "Owen Vey, software engineer building web and iOS apps that feel good to use.",
};

export const intro = {
  // The word in `highlight` gets the orange marker underline.
  greeting: "Hi, I'm",
  highlight: "Owen",
  // PLACEHOLDER: one or two sentences about you
  bio: "Software engineer building web and iOS apps that feel good to use.",
};

export const email = "owen.vey@gmail.com";

// `icon` is any Iconify name from an installed set, e.g. "tabler:world" or "tabler:brand-x" (browse at tabler.io/icons)
export const links = [
  { label: "GitHub", href: "https://github.com/OwenVey", icon: "tabler:brand-github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/owenvey", icon: "tabler:brand-linkedin" },
] as const;
