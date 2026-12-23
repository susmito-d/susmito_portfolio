// Shared site constants. Change a value here and it updates everywhere.

export const BASE_URL = "https://susmito-portfolio.vercel.app";
export const EMAIL = "susmitodatta@gmail.com";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Projects" }, // URL stays /work so existing Google results keep working
  { href: "/learning", label: "Learning" },
  { href: "/blog", label: "Writing" }, // URL stays /blog for the same reason
  { href: "/taisu", label: "TAISU" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const SOCIALS = [
  { label: "GitHub", handle: "susmito-d", href: "https://github.com/susmito-d" },
  { label: "LinkedIn", handle: "susmitodatta", href: "https://www.linkedin.com/in/susmitodatta/" },
  { label: "X", handle: "@DattaSusmito", href: "https://x.com/DattaSusmito" },
  { label: "Instagram", handle: "@dattasusmito", href: "https://www.instagram.com/dattasusmito" },
  { label: "Facebook", handle: "dattaSusmito", href: "https://www.facebook.com/dattaSusmito" },
  {
    label: "Discord",
    handle: "Discord server",
    href: "https://discord.com/channels/1545853093768339606/1545853094246613115",
  },
] as const;
