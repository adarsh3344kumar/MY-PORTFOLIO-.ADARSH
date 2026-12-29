import thumbnailAppointmentAgent from "../../../assets/thumbnails/appointment-agent.svg";
import thumbnailDeris from "../../../assets/thumbnails/deris.svg";
import thumbnailNeroHeadband from "../../../assets/thumbnails/nero-headband.svg";
import thumbnailHabitTracker from "../../../assets/thumbnails/habit-tracker.svg";

import type { ProjectPreview } from "../../types";

export default [
  {
    title: "AI Appointment Booking Agent",
    slug: "appointment-agent",
    thumbnail: thumbnailAppointmentAgent,
    description: "AI-powered virtual medical receptionist",
  },
  {
    title: "DERIS – Flood Prediction",
    slug: "deris",
    thumbnail: thumbnailDeris,
    description: "IoT + ML flood early warning system",
  },
  {
    title: "NERO Headband",
    slug: "nero-headband",
    thumbnail: thumbnailNeroHeadband,
    description: "React + Flask full-stack application",
  },
  {
    title: "Habit Tracker",
    slug: "habit-tracker",
    thumbnail: thumbnailHabitTracker,
    description: "Productivity & habit management app",
  },
] as const satisfies ProjectPreview[];
