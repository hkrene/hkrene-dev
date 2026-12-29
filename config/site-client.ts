import type {
  FooterConfig,
  PersonalInfo,
  PortfolioConfig,
  TrazoColophonConfig,
} from "@/config/types";

export const siteUrl = "https://akoder.xyz";

export const personalClientConfig: PersonalInfo = {
  fullName: "Hirwa Rene",
  firstName: "Hirwa",
  avatar: {
    src: "/favicon.svg",
    alt: "Hirwa Rene avatar",
    fallback: "HR",
  },
  location: {
    label: "Lubumbashi, DR Congo",
    timeZone: "Africa/Lubumbashi",
  },
  githubUsername: "Hkrene",
};

export const bannerClientConfig: PortfolioConfig["banner"] = {
  imageSrc: "/images/profile-banner-cutout.webp",
  imageAlt: "Paper cutouts of a keyboard, notebook, paper plane, and coffee cup",
  openSourceUrl: "https://github.com/hkrene",
  openSourceTooltip: "My GitHub",
  themeToggleLabel: "Toggle theme",
  themeShortcut: "D",
  themeTooltip: "Toggle theme",
  switchAudioSrc: "/switch.mp3",
};

export const footerClientConfig: FooterConfig = {
  quote: "The soul becomes dyed with the color of its thoughts.",
  attribution: "Marcus Aurelius",
  credit: "Cloned and inspired by Aditya",
  creditHref: "https://akoder.xyz/",
  artwork: {
    src: "/images/footer-garden-strip.webp",
    width: 1264,
    height: 600,
  },
};

export const trazoColophonConfig: TrazoColophonConfig = {
  label: "Explore Coinlect",
  ctaLabel: "Explore Coinlect",
  href: "https://coinlect.org",
};
