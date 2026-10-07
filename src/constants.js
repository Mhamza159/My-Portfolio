// Skills Section Logo's
import htmlLogo from "./assets/tech_logo/html.png";
import cssLogo from "./assets/tech_logo/css.png";
import javascriptLogo from "./assets/tech_logo/javascript.png";
import reactjsLogo from "./assets/tech_logo/reactjs.png";
import reduxLogo from "./assets/tech_logo/redux.png";
import tailwindcssLogo from "./assets/tech_logo/tailwindcss.png";
import materialuiLogo from "./assets/tech_logo/materialui.png";
import bootstrapLogo from "./assets/tech_logo/bootstrap.png";
import cLogo from "./assets/tech_logo/c.png";
import cppLogo from "./assets/tech_logo/cpp.png";
import gitLogo from "./assets/tech_logo/git.png";
import githubLogo from "./assets/tech_logo/github.png";
import vscodeLogo from "./assets/tech_logo/vscode.png";
import netlifyLogo from "./assets/tech_logo/netlify.png";
import vercelLogo from "./assets/tech_logo/vercel.png";
import ItzoneLogo from "./assets/company_logo/ItzoneLogo.webp";
import BuyPopCorn from "./assets/work_logo/BuyPopCorn.png";
import EatandSplit from "./assets/work_logo/EatandSplit.png";
import ApiCountries from "./assets/work_logo/ApiCountires.png";
import FarAwayTravel from "./assets/work_logo/FarAwayTravel.png";
import GitHub from "./assets/work_logo/GitHub.png";
import imageFinder from "./assets/work_logo/ImageFinder.png";
import PizzaHouse from "./assets/work_logo/PizzaHouse.png";
import WorldWisetour from "./assets/work_logo/WorldWiseTour.png";
// // Education Section Logo's

import Fast from "./assets/education_logo/Fast.jpg";

export const SkillsInfo = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", logo: htmlLogo },
      { name: "CSS", logo: cssLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "React JS", logo: reactjsLogo },
      { name: "Redux", logo: reduxLogo },
      { name: "Tailwind CSS", logo: tailwindcssLogo },
      { name: "Material UI", logo: materialuiLogo },
      { name: "Bootstrap", logo: bootstrapLogo },
    ],
  },

  {
    title: "Languages",
    skills: [
      { name: "C", logo: cLogo },
      { name: "C++", logo: cppLogo },
      { name: "JavaScript", logo: javascriptLogo },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", logo: gitLogo },
      { name: "GitHub", logo: githubLogo },
      { name: "VS Code", logo: vscodeLogo },
      { name: "Vercel", logo: vercelLogo },
      { name: "Netlify", logo: netlifyLogo },
    ],
  },
];

export const experiences = [
  {
    id: 0,
    img: ItzoneLogo,
    role: "Front-End-Developer",
    company: "ItZone.uk",
    date: "july 2024 - Dec 2024",
    desc: "Developed dynamic and scalable web applications using the Front-End stack, handling frontend  development. Collaborated with cross-functional teams to build responsive UI, implement RESTful APIs, and optimize application performance in an agile environment.",
    skills: ["HTML", "CSS", "JavaScript", "React JS", "Tailwind CSS", "Redux"],
  },
];

export const education = [
  {
    id: 0,
    img: Fast,
    school: "Fast National university ",
    date: "Sept 2018 - July 2023",
    grade: "C",
    desc: "I have completed my Bachelors's degree (BS) in Computer Science From FAST. During my time at Fast, I gained a strong foundation in programming, software development, and computer science principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, and Software Engineering. I actively participated in various workshops and technical events, which enhanced my skills and knowledge. My experience at FAST University has been instrumental in shaping my technical abilities and professional growth.",
    degree: "Bachelors of Computer Science -BS",
  },
];

export const projects = [
  {
    id: 0,
    title: "GitHub Profile Viewer",
    description:
      "Developed a web application using HTML, CSS, and JavaScript that allows users to search and view detailed GitHub profiles by integrating the GitHub REST API.",
    image: GitHub,
    tags: ["HTML", "CSS", "JavaScript", "API"],
    github: "https://github.com/Mhamza159/GitHub-Profile-Viewer",
    webapp: "https://git-hub-profile-viewer-tan.vercel.app/",
  },
  {
    id: 1,
    title: "Rest APi Countries",
    description:
      "Developed a responsive web application using HTML, CSS, and JavaScript with the REST Countries API to search and explore details about countries. Key Features:Search functionality by country name and region-wise filtering.Displays detailed information including flag, population, region, capital, and borders.Implemented Dark Mode / Light Mode toggle for better user experience.",
    image: ApiCountries,
    tags: ["HTML", "CSS", "JavaScript", "API"],
    github: "https://github.com/Mhamza159/REST_API_COUNTRIES",
    webapp: "https://rest-api-countries-theta.vercel.app/",
  },
  {
    id: 2,
    title: "Image Finder",
    description:
      "Developed a web application using HTML, CSS, and JavaScript that allows users to search and browse images by integrating a third-party Image Search API.",
    image: imageFinder,
    tags: ["API", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/Mhamza159/Image-Finder",
    webapp: "https://image-finder-green.vercel.app/",
  },
  {
    id: 3,
    title: "Pizza House",
    description:
      "Developed a fully responsive pizza ordering web application allowing users to browse a dynamic pizza menufetched from a remote API and place orders without account registration. Users can add multiple pizzas to a cart, mark orders as priority and update order status post-placement.Form Handling & Delivery Details: Collects name, phone number, address• Order Tracking: Generates unique order IDs for later lookup, with order retrieval based on ID",

    image: PizzaHouse,
    tags: ["React JS", "API", "Tailwind CSS", "React-Router", "Redux-ToolKit"],
    github: "https://github.com/Mhamza159/Pizza-house",
    webapp: "https://pizzahouse-nu.vercel.app/",
  },
  {
    id: 4,
    title: "Far Away travel",
    description:
      "Developed a travel checklist application using React JS.Implemented Local Storage for data persistence, so tasks remain saved even after page reload.Users can add, mark as complete, or delete travel-related tasks (like packing items, documents, bookings)..",
    image: FarAwayTravel,
    tags: ["JavaScript", "React JS", "HTML", "CSS"],
    github: "https://github.com/Mhamza159/Far-Away-Travel",
    webapp: "https://farawaytravel.vercel.app/",
  },
  {
    id: 5,
    title: "Eat-And-Split",
    description:
      "Built an expense sharing application using React JS.Users can add friends, record expenses, and split bills fairly.Maintains balances to show who owes whom.Simple and interactive UI for tracking shared expenses while eating out with friends.Data managed efficiently with React state management.",
    image: EatandSplit,
    tags: ["HTML", "CSS", "JavaScript", "React Js"],
    github: "https://github.com/Mhamza159/Eat-And-Split",
    webapp: "https://eatandsplit-ten.vercel.app/",
  },
  {
    id: 6,
    title: "Buy Pop Corn",
    description:
      "Developed a movie discovery application using React JS.Integrated with a movie API to allow users to search movies by title.Implemented ratings feature, where users can give their own ratings.Added a Watchlist functionality, saving favorite movies with Local Storage (persistent even after refresh",
    image: BuyPopCorn,
    tags: ["React JS", "JavaScript", "CSS", "HTML"],
    github: "https://codingmasterweb.in/",
    webapp: "https://codingmasterweb.in/",
  },
  {
    id: 7,
    title: "World Wise Tour",
    description:
      "Built a single-page application (SPA) .Implemented user authentication (fake login flow), allowing users to register cities they’ve traveled to and storetrip details.Fetched city data and trip details from an external API with loading states and error handling.Designed city list & map-based UI where users can add, view, and delete visited cities",
    image: WorldWisetour,
    tags: ["React JS", "API", "React-Router", "CSS-Modules", "GeoLocation API"],
    github: "https://github.com/Mhamza159/World-Wise-Project",
    webapp: "https://worldwisetour.vercel.app/",
  },
];
