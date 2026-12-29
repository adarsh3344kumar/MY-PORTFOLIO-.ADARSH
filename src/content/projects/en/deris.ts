import type { ProjectContent } from "../../types";

export default {
  title: "DERIS – Flood Prediction & Early Warning System",
  theme: "dark",
  tags: ["python", "fastapi", "postgresql", "ai"],
  source: "https://github.com/adarsh3344kumar/DERIS",
  description:
    "An IoT and Machine Learning-based flood prediction and early warning system.<br/><br/>Built around environmental sensor data, MQTT communication, ML-based risk prediction and alert generation.",
  components: [
    {
      type: "list",
      props: {
        title: "Tech Stack",
        items: [
          "Python",
          "Scikit-learn",
          "Machine Learning",
          "Random Forest",
          "FastAPI",
          "MQTT",
          "ESP32",
          "PostgreSQL",
          "Flutter",
        ],
      },
    },
    {
      type: "list",
      props: {
        title: "Key Features",
        items: [
          "Environmental sensor data ingestion",
          "MQTT-based device communication",
          "ML-based flood risk prediction",
          "Early warning alert generation",
          "Cloud deployment concepts",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
