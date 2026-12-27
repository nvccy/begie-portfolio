export type SocialLink = {
  label: string;
  href: string;
  icon: string;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  url: string;
  tag: string;
};

export const profile = {
  name: "Begie",
  handle: "@urboybegie",
  role: "IT Student",
  age: "17",
  vibe: "Vibe Coder",
  location: "Philippines",
  footerText: "© 2026 | Begie",
  music: {
    youtubeId: "7GhO2lncvBg",
    title: "Background music",
  },
  socials: [
    {
      label: "Facebook",
      href: "https://www.facebook.com/begietheyearner",
      icon: "ri-facebook-circle-fill",
    },
    {
      label: "Telegram",
      href: "https://t.me/seijipromt",
      icon: "ri-telegram-fill",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/urboybegie",
      icon: "ri-instagram-line",
    },
  ] satisfies SocialLink[],
};

export const projects: Project[] = [];
