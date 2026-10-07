import htmlLogo from "../assets/tech_logo/html.png";
import cssLogo from "../assets/tech_logo/css.png";
import javascriptLogo from "../assets/tech_logo/javascript.png";
import reactjsLogo from "../assets/tech_logo/reactjs.png";
import reduxLogo from "../assets/tech_logo/redux.png";
import tailwindcssLogo from "../assets/tech_logo/tailwindcss.png";
import materialuiLogo from "../assets/tech_logo/materialui.png";
import bootstrapLogo from "../assets/tech_logo/bootstrap.png";
import cLogo from "../assets/tech_logo/c.png";
import cppLogo from "../assets/tech_logo/cpp.png";
import gitLogo from "../assets/tech_logo/git.png";
import githubLogo from "../assets/tech_logo/github.png";
import vscodeLogo from "../assets/tech_logo/vscode.png";
import netlifyLogo from "../assets/tech_logo/netlify.png";
import vercelLogo from "../assets/tech_logo/vercel.png";
import nodejsLogo from "../assets/tech_logo/nodejs.png";
import expressLogo from "../assets/tech_logo/express.png";
import mongodbLogo from "../assets/tech_logo/mongodb.png";
import postmanLogo from "../assets/tech_logo/postman.png";
import nextjsLogo from "../assets/tech_logo/nextjs.png";
import typescriptLogo from "../assets/tech_logo/typescript.png";

export const skillCategories = [
  {
    title: "MERN & Backend",
    description: "Server architecture, RESTful API design, database modeling, and full stack orchestration",
    skills: [
      { name: "Node.js", logo: nodejsLogo, level: "Advanced" },
      { name: "Express.js", logo: expressLogo, level: "Advanced" },
      { name: "MongoDB", logo: mongodbLogo, level: "Advanced" },
      { name: "React JS", logo: reactjsLogo, level: "Advanced" },
      { name: "REST APIs", logo: postmanLogo, level: "Advanced" },
      { name: "Next.js", logo: nextjsLogo, level: "Intermediate" },
    ],
  },
  {
    title: "Frontend",
    description: "Core technologies and libraries for crafting responsive, interactive user interfaces",
    skills: [
      { name: "React JS", logo: reactjsLogo, level: "Advanced" },
      { name: "JavaScript", logo: javascriptLogo, level: "Advanced" },
      { name: "TypeScript", logo: typescriptLogo, level: "Intermediate" },
      { name: "Redux", logo: reduxLogo, level: "Intermediate" },
      { name: "Tailwind CSS", logo: tailwindcssLogo, level: "Advanced" },
      { name: "HTML5", logo: htmlLogo, level: "Advanced" },
      { name: "CSS3", logo: cssLogo, level: "Advanced" },
      { name: "Material UI", logo: materialuiLogo, level: "Intermediate" },
      { name: "Bootstrap", logo: bootstrapLogo, level: "Intermediate" },
    ],
  },
  {
    title: "Languages",
    description: "Programming paradigms and core computational foundations",
    skills: [
      { name: "JavaScript", logo: javascriptLogo, level: "Advanced" },
      { name: "TypeScript", logo: typescriptLogo, level: "Intermediate" },
      { name: "C++", logo: cppLogo, level: "Intermediate" },
      { name: "C", logo: cLogo, level: "Intermediate" },
    ],
  },
  {
    title: "Tools & DevOps",
    description: "Developer tooling, API testing, version control, and cloud deployments",
    skills: [
      { name: "Git", logo: gitLogo, level: "Advanced" },
      { name: "GitHub", logo: githubLogo, level: "Advanced" },
      { name: "Postman", logo: postmanLogo, level: "Advanced" },
      { name: "VS Code", logo: vscodeLogo, level: "Advanced" },
      { name: "Vercel", logo: vercelLogo, level: "Intermediate" },
      { name: "Netlify", logo: netlifyLogo, level: "Intermediate" },
    ],
  },
];

// Flat list for infinite logo marquee
export const marqueeSkills = [
  { name: "MongoDB", logo: mongodbLogo },
  { name: "Express.js", logo: expressLogo },
  { name: "React JS", logo: reactjsLogo },
  { name: "Node.js", logo: nodejsLogo },
  { name: "Next.js", logo: nextjsLogo },
  { name: "TypeScript", logo: typescriptLogo },
  { name: "JavaScript", logo: javascriptLogo },
  { name: "Tailwind CSS", logo: tailwindcssLogo },
  { name: "Redux", logo: reduxLogo },
  { name: "Postman", logo: postmanLogo },
  { name: "GitHub", logo: githubLogo },
  { name: "Git", logo: gitLogo },
  { name: "HTML5", logo: htmlLogo },
  { name: "CSS3", logo: cssLogo },
];
