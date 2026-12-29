import type { ProjectContent } from "../../types";

export default {
  title: "AI Appointment Booking Agent",
  theme: "dark",
  tags: ["ai", "typescript"],
  source: "https://github.com/adarsh3344kumar/AI-Appointment-Booking-Agent",
  description:
    "An AI-powered virtual medical receptionist for conversational appointment booking, rescheduling and cancellation.<br/><br/>The agent checks doctor availability, stores appointments, integrates with Google Calendar and sends confirmation emails.",
  components: [
    {
      type: "list",
      props: {
        title: "Tech Stack",
        items: ["AI Agent Workflows", "TypeScript", "Calendar Integration", "Email Integration"],
      },
    },
    {
      type: "list",
      props: {
        title: "Key Features",
        items: [
          "Conversational appointment booking, rescheduling and cancellation",
          "Doctor availability checks",
          "Appointment storage",
          "Google Calendar integration",
          "Confirmation emails",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
