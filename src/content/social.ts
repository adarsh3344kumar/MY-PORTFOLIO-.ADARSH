export const social = [
  { url: "mailto:exohumanos@gmail.com", name: "mail" },
  { url: "https://github.com/adarsh3344kumar", name: "github" },
  { url: "https://www.linkedin.com/in/adarsh-kumar-bb7552314", name: "linkedin" },
  { url: "https://www.instagram.com/adarsh.build911", name: "instagram" },
] as const satisfies { url: string; name: "mail" | "github" | "instagram" | "linkedin" | "x" }[];
