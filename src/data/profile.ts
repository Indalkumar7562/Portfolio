export interface ProfileData {
  name: string;
  role: string;
  headline: string;
  subheadline: string;
  bioIntro: string;
  aboutText: string[];
  education: {
    degree: string;
    field: string;
    institution: string;
    location: string;
    status: string;
    expectedGraduation: string;
    highlights: string[];
  };
  social: {
    github: string;
    linkedin: string; // Editable configuration value
    email: string;
  };
  availability: {
    status: string;
    badge: string;
    seeking: string;
  };
  philosophy: {
    title: string;
    points: { label: string; desc: string }[];
  };
}

export const PROFILE: ProfileData = {
  name: "Indal Kumar",
  role: "Frontend Engineer | UI/UX Enthusiast | Product Developer",
  headline: "Designing Interfaces. Engineering Experiences.",
  subheadline: "I combine frontend engineering and product thinking to build responsive, intuitive, and scalable digital experiences.",
  bioIntro: "I build intuitive, responsive, and user-focused digital experiences by combining frontend engineering with thoughtful UI/UX design. I enjoy transforming complex problems into simple, elegant, and functional products.",
  aboutText: [
    "I'm a final-year Computer Science Engineering student at Parul University with a strong interest in frontend development, product engineering, and UI/UX design.",
    "I enjoy developing web applications that solve practical problems while maintaining a strong focus on usability, visual consistency, and performance.",
    "My development experience includes working with React, JavaScript, Node.js, Express, MongoDB, PostgreSQL, and REST APIs.",
    "I am particularly interested in transforming product ideas and design concepts into functional, user-friendly applications."
  ],
  education: {
    degree: "B.Tech",
    field: "Computer Science and Engineering",
    institution: "Parul University",
    location: "Vadodara, Gujarat",
    status: "Final-Year B.Tech CSE Student (7th/8th Semester)",
    expectedGraduation: "2025",
    highlights: [
      "Core coursework: Data Structures & Algorithms, Object-Oriented Software Design, Database Management Systems, Web Technologies, Computer Networks.",
      "Practical project focus: Full-stack SaaS platforms, automated evaluation tools, and modern reactive client architectures.",
      "Active participant in technical problem-solving, open-source explorations, and UI component prototyping."
    ]
  },
  social: {
    github: "https://github.com/Indalkumar7562",
    // EDITABLE: Update with your official LinkedIn profile URL when ready
    linkedin: "https://linkedin.com/in/indal-kumar-dev",
    email: "indalkumar62073@gmail.com",
  },
  availability: {
    status: "Active",
    badge: "Open to Opportunities",
    seeking: "UI / Frontend Engineer – Product & UX Design (Demandbase & leading product engineering teams)",
  },
  philosophy: {
    title: "Product & Engineering Principles",
    points: [
      {
        label: "User-Centered Architecture",
        desc: "Design begins with genuine workflows. Every component should remove cognitive friction before adding visual polish."
      },
      {
        label: "Design Systems & Token Consistency",
        desc: "Predictable typography, spatial rhythm, and strict state styling turn ad-hoc screens into unified software products."
      },
      {
        label: "Performance as a Feature",
        desc: "Sub-100ms interactions, optimized bundle footprints, lazy boundary loading, and accessible semantic DOM."
      },
      {
        label: "End-to-End Product Empathy",
        desc: "Bridging the gap between Figma mockups, API contracts, and real production user experience."
      }
    ]
  }
};
