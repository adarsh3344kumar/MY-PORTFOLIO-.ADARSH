<script setup lang="ts">
import { t } from "../../../i18n/utils/translate";
import NotchSection from "../../../components/NotchSection.vue";

const experience = [
  {
    role: "Founder & CEO",
    org: "EXO-HUMANOS",
    period: "Aug 2026 – Present",
    points: [
      "Building an initiative focused on AI, robotics and biomechanics",
      "Exploring human-assistive technologies",
      "Working on rehabilitation, mobility, ergonomics and human augmentation concepts",
    ],
  },
  {
    role: "Artificial Intelligence Intern",
    org: "Codec Technologies",
    period: "Jun 2026 – Nov 2026",
    points: ["Artificial Intelligence", "AI-based projects", "Practical technical learning"],
  },
  {
    role: "Full-Stack Development Intern",
    org: "Codec Technologies",
    period: "Jun 2026 – Jul 2026",
    points: [
      "HTML5, CSS3, JavaScript",
      "React.js, Node.js, Express.js, MongoDB",
      "REST APIs, JWT Authentication, Git & GitHub",
    ],
  },
  {
    role: "Student Volunteer — AI Agent Builder Series",
    org: "Google for Developers × AI House",
    period: "Jul 2026 – Aug 2026",
    points: [
      "AI developer workshops and community support",
      "Gemini, Google AI Studio, Agent Development Kit (ADK), Model Context Protocol (MCP)",
      "AI Agent Development",
    ],
  },
];

const leadership = [
  { role: "Campus Ambassador", org: "SkillSpardha", period: "Sep 2026 – Present" },
  { role: "Campus Ambassador", org: "Octopyder Services Pvt. Ltd.", period: "Nov 2025 – Jan 2026" },
  { role: "Student Coordinator", org: "Institution's Innovation Council, VGU", period: "Feb 2026 – Apr 2026" },
];

const education = [
  {
    degree: "B.Tech – Computer Software Engineering",
    org: "Vivekanand Global University (VGU), Jaipur",
    period: "2025 – 2029 (Expected)",
    detail: "CGPA: 7.5",
  },
  { degree: "Class XII", org: "School", period: "", detail: "61%" },
  { degree: "Class X", org: "School", period: "", detail: "73%" },
];

const skillGroups = [
  {
    title: "Programming Languages",
    items: ["Python", "Java", "C", "JavaScript", "HTML5", "CSS3"],
  },
  {
    title: "Machine Learning & Data",
    items: [
      "Scikit-learn",
      "Machine Learning Fundamentals",
      "Generative AI",
      "AI Agents",
      "ML Model Training",
      "Data Analysis",
      "SQL, Excel",
      "TensorFlow & PyTorch (Beginner)",
    ],
  },
  {
    title: "Web & Backend",
    items: ["React.js", "Node.js", "Express.js", "FastAPI", "Flask", "REST APIs", "Bootstrap", "JWT"],
  },
  {
    title: "Databases & Tools",
    items: ["MongoDB", "PostgreSQL", "Git", "GitHub", "MQTT", "Google AI Studio", "Cloud Fundamentals"],
  },
];

const certifications = [
  {
    name: "Introduction to AI — Google (Coursera)",
    url: "https://coursera.org/verify/EHT3ZCV4KP7U",
  },
  {
    name: "GenAI for Everyone — Coursera",
    url: "https://coursera.org/verify/CZAKE79HGA94",
  },
  {
    name: "Building Your First AI Agent with OpenAI — Coursera",
    url: "https://coursera.org/verify/ATVL515NWTDJ",
  },
  {
    name: "Claude Code: Software Engineering with Generative AI Agents — Vanderbilt University (Coursera)",
    url: "https://coursera.org/verify/56S2C9WB3F8R",
  },
  {
    name: "Gen AI Apps: Transform Your Work — Google Cloud (Coursera)",
    url: "https://coursera.org/verify/9KWXDT8APTLV",
  },
  { name: "Code-e-Manipal 2.0 — Certificate of Participation", url: "" },
  { name: "Code Circuit – Saviskar 2026 — Certificate of Participation", url: "" },
];

const achievements = [
  "7× Hackathon Winner",
  "Founder & CEO — EXO-HUMANOS",
  "AI Agent Builder Series Volunteer — Google for Developers × AI House",
  "Campus Ambassador — SkillSpardha & Octopyder Services",
  "Student Coordinator — VGU Innovation Council",
  "Active participant in hackathons and technology communities",
];

const languages = [
  { name: "Hindi", level: "Fluent" },
  { name: "English", level: "Working Proficiency" },
  { name: "German", level: "Currently Learning" },
];
</script>

<template>
  <div class="experience">
    <NotchSection class="experience-notch-start" />
    <NotchSection class="experience-notch-end" />

    <!-- Experience -->
    <div class="grid">
      <div class="experience-header">
        <h2 class="experience-title">{{ t("experience") }}</h2>
      </div>
    </div>
    <div class="grid">
      <div class="experience-list">
        <article v-for="job in experience" :key="job.org + job.period" class="experience-item">
          <div class="experience-item-head">
            <h3 class="experience-item-role">{{ job.role }}</h3>
            <p class="experience-item-org">{{ job.org }}</p>
          </div>
          <p class="experience-item-period">{{ job.period }}</p>
          <ul class="experience-item-points">
            <li v-for="point in job.points" :key="point">{{ point }}</li>
          </ul>
        </article>
      </div>
    </div>

    <!-- Leadership -->
    <div class="grid">
      <div class="experience-header">
        <h2 class="experience-subtitle">Leadership & Volunteering</h2>
      </div>
    </div>
    <div class="grid">
      <div class="experience-list">
        <article v-for="role in leadership" :key="role.org + role.period" class="experience-item experience-item-compact">
          <div class="experience-item-head">
            <h3 class="experience-item-role">{{ role.role }}</h3>
            <p class="experience-item-org">{{ role.org }}</p>
          </div>
          <p class="experience-item-period">{{ role.period }}</p>
        </article>
      </div>
    </div>

    <!-- Skills -->
    <div class="grid">
      <div class="experience-header">
        <h2 class="experience-title">{{ t("services") }}</h2>
      </div>
    </div>
    <div class="grid">
      <div class="experience-skills">
        <div v-for="group in skillGroups" :key="group.title" class="experience-skill-group">
          <h3 class="experience-skill-group-title">{{ group.title }}</h3>
          <div class="experience-skill-tags">
            <span v-for="item in group.items" :key="item" class="experience-skill-tag">{{ item }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Projects note is covered by Projects section above -->

    <!-- Education -->
    <div class="grid">
      <div class="experience-header">
        <h2 class="experience-title">{{ t("education") }}</h2>
      </div>
    </div>
    <div class="grid">
      <div class="experience-list">
        <article v-for="edu in education" :key="edu.degree + edu.detail" class="experience-item experience-item-compact">
          <div class="experience-item-head">
            <h3 class="experience-item-role">{{ edu.degree }}</h3>
            <p class="experience-item-org">{{ edu.org }}</p>
          </div>
          <p class="experience-item-period">{{ edu.period }}<template v-if="edu.detail"> · {{ edu.detail }}</template></p>
        </article>
      </div>
    </div>

    <!-- Certifications -->
    <div class="grid">
      <div class="experience-header">
        <h2 class="experience-title">{{ t("certifications") }}</h2>
      </div>
    </div>
    <div class="grid">
      <div class="experience-list">
        <div v-for="cert in certifications" :key="cert.name" class="experience-cert">
          <p class="experience-cert-name">{{ cert.name }}</p>
          <a
            v-if="cert.url"
            :href="cert.url"
            target="_blank"
            rel="noopener noreferrer"
            class="experience-cert-link"
            >{{ t("verify") }} ↗</a
          >
        </div>
      </div>
    </div>

    <!-- Achievements & Languages -->
    <div class="grid">
      <div class="experience-columns">
        <div class="experience-column">
          <h2 class="experience-title">{{ t("achievements") }}</h2>
          <ul class="experience-achievements">
            <li v-for="item in achievements" :key="item">{{ item }}</li>
          </ul>
        </div>
        <div class="experience-column">
          <h2 class="experience-title">{{ t("languages") }}</h2>
          <ul class="experience-achievements">
            <li v-for="lang in languages" :key="lang.name">
              <strong>{{ lang.name }}</strong> — {{ lang.level }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.experience {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: var(--space-xxl) var(--space-outer) var(--space-xxxl);
  background-color: var(--color-beige-400);
  gap: var(--space-xl);
  position: relative;

  @include mixins.mq("md") {
    padding-top: var(--space-xxxl);
    padding-bottom: var(--space-xxxl);
    gap: var(--space-xxl);
  }

  &-notch {
    &-start {
      position: absolute;
      top: 0;
      left: 0;
      transform: translateY(-100%);
      color: var(--color-beige-400);
      --icon-color: var(--color-beige-400);
    }

    &-end {
      position: absolute;
      bottom: 0;
      left: 0;
      color: var(--color-beige-600);
      --icon-color: var(--color-beige-600);
    }
  }

  &-header {
    grid-column: 1 / 13;
    padding-top: var(--space-md);

    @include mixins.mq("md") {
      grid-column: 1 / 10;
    }

    @include mixins.mq("lg") {
      grid-column: 3 / 8;
    }
  }

  &-title {
    font-weight: 900;
    letter-spacing: 0.02em;
    font-size: var(--font-size-title-md);
    color: var(--color-text-400);

    @include mixins.mq("sm") {
      font-size: var(--font-size-title-lg);
    }

    @include mixins.mq("xl") {
      font-size: var(--font-size-title-xl);
    }
  }

  &-subtitle {
    font-weight: 700;
    font-size: var(--font-size-title-sm);
    color: var(--color-text-300);
    letter-spacing: 0.02em;
  }

  &-list {
    grid-column: 1 / 13;
    display: flex;
    flex-direction: column;
    gap: var(--space-lg);

    @include mixins.mq("md") {
      grid-column: 2 / 12;
    }

    @include mixins.mq("lg") {
      grid-column: 3 / 11;
    }
  }

  &-item {
    display: flex;
    flex-direction: column;
    gap: var(--space-xs);
    padding-bottom: var(--space-md);
    border-bottom: var(--stroke-sm) solid var(--color-grayscale-400);

    &:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }

    &-head {
      display: flex;
      flex-direction: column;
      gap: 2px;

      @include mixins.mq("md") {
        flex-direction: row;
        align-items: baseline;
        justify-content: space-between;
        gap: var(--space-md);
      }
    }

    &-role {
      font-size: var(--font-size-lg);
      font-weight: 700;
      color: var(--color-text-400);
    }

    &-org {
      font-size: var(--font-size-md);
      font-weight: 600;
      color: var(--color-cyan-500);
    }

    &-period {
      font-size: var(--font-size-sm);
      color: var(--color-text-300);
      font-weight: 500;
    }

    &-points {
      display: flex;
      flex-direction: column;
      gap: var(--space-xxs);
      margin-top: var(--space-xxs);

      li {
        font-size: var(--font-size-md);
        color: var(--color-text-300);
        line-height: var(--line-height-copy);
        padding-left: var(--space-md);
        position: relative;

        &::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0.7em;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: var(--color-cyan-500);
        }
      }
    }
  }

  &-skills {
    grid-column: 1 / 13;
    display: grid;
    gap: var(--space-lg);
    grid-template-columns: 1fr;

    @include mixins.mq("md") {
      grid-column: 2 / 12;
      grid-template-columns: repeat(2, 1fr);
    }

    @include mixins.mq("lg") {
      grid-column: 3 / 11;
      grid-template-columns: repeat(3, 1fr);
    }
  }

  &-skill {
    &-group {
      display: flex;
      flex-direction: column;
      gap: var(--space-sm);
      padding: var(--space-md);
      border: var(--stroke-sm) solid var(--color-grayscale-400);
      border-radius: var(--radius-lg);
      background-color: var(--color-beige-500);
    }

    &-group-title {
      font-size: var(--font-size-sm);
      font-weight: 700;
      color: var(--color-text-400);
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }

    &-tags {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-xs);
    }

    &-tag {
      font-size: var(--font-size-xs);
      font-weight: 600;
      color: var(--color-text-300);
      background-color: var(--color-beige-400);
      border: var(--stroke-sm) solid var(--color-grayscale-400);
      border-radius: var(--radius-md);
      padding: var(--space-xxs) var(--space-sm);
    }
  }

  &-cert {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: var(--space-md);
    padding-bottom: var(--space-sm);
    border-bottom: var(--stroke-sm) solid var(--color-grayscale-400);

    &:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }

    &-name {
      font-size: var(--font-size-md);
      color: var(--color-text-400);
      font-weight: 500;
    }

    &-link {
      font-size: var(--font-size-sm);
      font-weight: 700;
      color: var(--color-cyan-500);
      white-space: nowrap;
      text-decoration: none;

      &:hover {
        text-decoration: underline;
      }
    }
  }

  &-columns {
    grid-column: 1 / 13;
    display: grid;
    gap: var(--space-xl);
    grid-template-columns: 1fr;

    @include mixins.mq("md") {
      grid-column: 2 / 12;
      grid-template-columns: repeat(2, 1fr);
    }

    @include mixins.mq("lg") {
      grid-column: 3 / 11;
    }
  }

  &-column {
    display: flex;
    flex-direction: column;
    gap: var(--space-md);
  }

  &-achievements {
    display: flex;
    flex-direction: column;
    gap: var(--space-xs);

    li {
      font-size: var(--font-size-md);
      color: var(--color-text-300);
      padding-left: var(--space-md);
      position: relative;
      line-height: var(--line-height-copy);

      &::before {
        content: "";
        position: absolute;
        left: 0;
        top: 0.7em;
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background-color: var(--color-cyan-500);
      }
    }
  }
}
</style>
