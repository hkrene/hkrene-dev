import type { SocialLink } from "@/config/types";

export const socialSectionConfig = {
  title: "Socials",
};

/** Public profile, used by links whose job is to follow rather than message. */
export const xProfileUrl = "https://x.com/0Xhkrene";

/** Opens a direct X chat with Hirwa, not just his profile. */
export const xChatUrl =
  "https://x.com/messages/compose?recipient_id=1904507423185887232";

export const socialsConfig: SocialLink[] = [
  {
    id: "github",
    platform: "GitHub",
    handle: "@Hkrene",
    href: "https://github.com/hkrene",
    icon: "github",
    action: "external",
    order: 1,
    enabled: true,
  },
  {
    id: "x",
    platform: "X (Twitter)",
    handle: "@0Xhkrene",
    href: xChatUrl,
    icon: "x",
    action: "external",
    tooltipDefault: "Chat on X",
    order: 2,
    enabled: true,
  },
  {
    id: "linkedin",
    platform: "LinkedIn",
    handle: "in/hkrene",
    href: "https://www.linkedin.com/in/hkrene",
    icon: "linkedin",
    action: "external",
    tooltipDefault: "Connect on LinkedIn",
    order: 3,
    enabled: true,
  },
  {
    id: "telegram",
    platform: "Telegram",
    handle: "@hkrene",
    href: "https://t.me/hkrene",
    icon: "telegram",
    action: "external",
    tooltipDefault: "Message on Telegram",
    order: 4,
    enabled: true,
  },
  {
    id: "whatsapp",
    platform: "WhatsApp",
    handle: "+243 971 379 450",
    href: "https://wa.me/243971379450",
    icon: "whatsapp",
    action: "external",
    tooltipDefault: "Message on WhatsApp",
    order: 5,
    enabled: true,
  },
  {
    id: "email",
    platform: "Email",
    handle: "hirwarene6@gmail.com",
    href: "mailto:hirwarene6@gmail.com",
    icon: "gmail",
    action: "mailto",
    tooltipDefault: "Send email",
    order: 6,
    enabled: true,
  },
];
