import profileImage from "../assets/company_logo/ProfileImage.jpg";

export const personalData = {
  name: "Hamza Hakim",
  firstName: "Hamza",
  lastName: "Hakim",
  roleLabel: "Full Stack MERN Developer",
  location: "Lahore, PK",
  country: "Pakistan",
  taglines: [
    "Full Stack MERN Developer",
    "Software Engineer",
    "Backend & Frontend Specialist",
    "Coder",
  ],
  heroIntro:
    "I design and engineer scalable web applications with MongoDB, Express, React, and Node.js — focusing on clean architecture, dependable APIs, and interfaces that stay calm under load.",
  bioParagraphs: [
    "I am a Software Engineer experienced in building full-stack web applications across the MERN stack (MongoDB, Express.js, React, and Node.js). My focus is writing clear, maintainable systems from database schema design to responsive frontend state.",
    "Whether architecting role-based backend services, integrating third-party REST APIs, or refining layout details and scroll performance, I care about software that feels solid to use and straightforward to maintain.",
  ],
  facts: [
    { label: "Focus", value: "Full Stack MERN" },
    { label: "Education", value: "FAST National University" },
    { label: "Currently", value: "A to Z Coder · ItZone.uk" },
    { label: "Interests", value: "Architecture, UI & Interaction" },
  ],
  principles: [
    {
      number: "01",
      title: "Architecture",
      description:
        "Modular React applications paired with structured Express APIs, predictable state flow, and clean MongoDB schemas.",
    },
    {
      number: "02",
      title: "UI & Interaction",
      description:
        "Restrained typography, responsive grid discipline, and purposeful motion that respects accessibility and frame budgets.",
    },
  ],
  availability: {
    status: "Available for full-time & freelance",
    responseTime: "within 24h",
    stack: "MongoDB · Express · React · Node",
  },
  resumeUrl: "/Mohammad-Hamza-Hakim-CV.pdf",
  resumeFilename: "Mohammad-Hamza-Hakim-CV.pdf",
  profileImage,
  profileCaption: "Hamza Hakim — Lahore, 2026",
  email: "mhamzaofficial159@gmail.com",
  copyrightYear: "2026",
  socials: {
    github: "https://github.com/Mhamza159",
    linkedin: "https://www.linkedin.com/in/m-hamza-hakim-914534365",
  },
  emailjs: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_zr41exa",
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_d65myh6",
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "U7Zf5-QDjJp0suoQK",
  },
};
