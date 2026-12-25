export type Platform =
  | "x"
  | "instagram"
  | "github"
  | "linkedin"
  | "youtube"
  | "twitch"
  | "figma"
  | "notion"

export type Social = {
  platform: Platform
  label: string
  href: string
}

export type IntroPart = string | { text: string; href: string }

const intro: IntroPart[][] = [
  [
    "I care about how things look, how they feel, and who they bring together. Most of my time goes into communities: the people in them, and the tools that help them thrive.",
  ],
  [
    "I'm a Team Lead at ",
    { text: "My Story Crafted", href: "https://mystorycrafted.com" },
    ".",
  ],
  [
    "I'm also designing ",
    { text: "Velice", href: "https://vylee.xyz" },
    ", a new family of community apps made to work together seamlessly.",
  ],
]

export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://sreeman.vylee.xyz",
  name: "Sreeman Reddy",
  handle: "@sreemangg",
  email: "contact@sreemanreddy.com",
  intro,
  bio: intro[0].map((part) => (typeof part === "string" ? part : part.text)).join(""),
  avatar: {
    light: "/avatar-light.jpg",
    dark: "/avatar-dark.jpg",
  },
}

export const socials: Social[] = [
  { platform: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/sreemangg" },
  { platform: "youtube", label: "YouTube", href: "https://www.youtube.com/@sreemangg" },
  { platform: "instagram", label: "Instagram", href: "https://instagram.com/sreemangg" },
  { platform: "github", label: "GitHub", href: "https://github.com/sreemangg" },
  { platform: "x", label: "X", href: "https://x.com/sreemangg" },
  { platform: "twitch", label: "Twitch", href: "https://www.twitch.tv/sreemangg" },
  { platform: "figma", label: "Figma Community", href: "https://www.figma.com/@sreemangg" },
  { platform: "notion", label: "Notion Marketplace", href: "https://www.notion.com/@sreemangg" },
]