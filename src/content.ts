// Everything you'll want to edit lives here.
// Lines marked PLACEHOLDER are stand-ins: swap them for the real thing.

export const site = {
  name: "Owen Vey",
  url: "https://owenvey.com",
  // PLACEHOLDER: meta description for search results and link previews
  description: "Owen Vey is a software engineer building web and iOS apps that feel good to use.",
};

export const intro = {
  // The word in `highlight` gets the orange marker underline.
  greeting: "Hi, I'm",
  highlight: "Owen",
  // PLACEHOLDER: one or two sentences about you
  bio: "Software engineer building web and iOS apps that feel good to use.",
};

// PLACEHOLDER: an address that reaches you (owenvey.com has no email set up yet)
export const email = "hello@owenvey.com";

// `icon` is any Iconify name from an installed set, e.g. "tabler:world" or "tabler:brand-x" (browse at tabler.io/icons)
export const links = [
  { label: "GitHub", href: "https://github.com/OwenVey", icon: "tabler:brand-github" },
  // PLACEHOLDER: your LinkedIn URL
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: "tabler:brand-linkedin" },
] as const;
