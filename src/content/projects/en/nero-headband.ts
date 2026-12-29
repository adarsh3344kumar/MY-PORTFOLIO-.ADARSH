import type { ProjectContent } from "../../types";

export default {
  title: "NERO Headband",
  theme: "dark",
  tags: ["python", "flask", "react"],
  source: "https://github.com/adarsh3344kumar/NERO-HEADBAND-",
  description:
    "A full-stack application demo featuring a React frontend and Flask backend.<br/><br/>Includes registration, login, waitlist, order and admin endpoints.",
  components: [
    {
      type: "list",
      props: {
        title: "Tech Stack",
        items: ["Python", "Flask", "React.js", "REST APIs"],
      },
    },
    {
      type: "list",
      props: {
        title: "Key Features",
        items: [
          "User registration and login",
          "Waitlist management",
          "Order endpoints",
          "Admin endpoints",
          "REST API backend",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
