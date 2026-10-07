import ItzoneLogo from "../assets/company_logo/ItzoneLogo.webp";
import Fast from "../assets/education_logo/Fast.jpg";

export const experiencesData = [
  {
    id: 0,
    role: "Full Stack MERN Developer",
    company: "A to Z Coder",
    period: "Jan 2025 - Present (1 Year)",
    description:
      "Engineered scalable end-to-end web applications using MongoDB, Express.js, React.js, and Node.js. Architected secure RESTful APIs, implemented JWT authentication, designed robust MongoDB database schemas, and delivered responsive, high-performance user interfaces with Redux and Tailwind CSS.",
    skills: ["MongoDB", "Express.js", "React JS", "Node.js", "REST APIs", "Redux", "Tailwind CSS"],
    logo: null,
    type: "work",
  },
  {
    id: 1,
    role: "Front-End-Developer",
    company: "ItZone.uk",
    period: "July 2024 - Dec 2024",
    description:
      "Developed dynamic and scalable web applications using the Front-End stack, handling frontend development. Collaborated with cross-functional teams to build responsive UI, implement RESTful APIs, and optimize application performance in an agile environment.",
    skills: ["HTML", "CSS", "JavaScript", "React JS", "Tailwind CSS", "Redux"],
    logo: ItzoneLogo,
    type: "work",
  },
];

export const educationData = [
  {
    id: 0,
    institution: "Fast National University",
    degree: "Bachelors of Computer Science - BS",
    period: "Sept 2018 - July 2023",
    grade: "C",
    description:
      "Completed Bachelor's degree (BS) in Computer Science from FAST. Gained strong algorithmic foundation, software engineering principles, database systems, and object-oriented programming.",
    logo: Fast,
    type: "education",
  },
];

export const journeyData = [
  {
    id: "exp-atoz",
    title: "Full Stack MERN Developer",
    organization: "A to Z Coder",
    period: "Jan 2025 - Present (1 Year)",
    description:
      "Engineered scalable end-to-end web applications using MongoDB, Express.js, React.js, and Node.js. Architected secure RESTful APIs, implemented JWT authentication, and built high-performance responsive web interfaces.",
    skills: ["MongoDB", "Express.js", "React JS", "Node.js", "REST APIs", "Tailwind CSS"],
    logo: null,
    badgeText: "A2Z",
    type: "Experience",
  },
  {
    id: "exp-itzone",
    title: "Front-End-Developer",
    organization: "ItZone.uk",
    period: "July 2024 - Dec 2024",
    description:
      "Developed dynamic and scalable web applications using the Front-End stack, handling frontend development. Collaborated with cross-functional teams to build responsive UI, implement RESTful APIs, and optimize application performance in an agile environment.",
    skills: ["HTML", "CSS", "JavaScript", "React JS", "Tailwind CSS", "Redux"],
    logo: ItzoneLogo,
    type: "Experience",
  },
  {
    id: "edu-fast",
    title: "Bachelors of Computer Science - BS",
    organization: "Fast National University",
    period: "Sept 2018 - July 2023",
    description:
      "I have completed my Bachelors's degree (BS) in Computer Science From FAST. During my time at Fast, I gained a strong foundation in programming, software development, and computer science principles.",
    grade: "C",
    logo: Fast,
    type: "Education",
  },
];
