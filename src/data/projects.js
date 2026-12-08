export const PROJECT_CATEGORIES = [
  "All",
  "MERN Stack",
  "React",
  "JavaScript",
  "HTML & CSS",
];

export const projectsData = [
  {
    id: "elvara-hrm",
    index: "01",
    title: "Elvara HRM",
    summary:
      "End-to-end HR management platform with 28 backend modules, automated payroll engine, CASL RBAC, and AI assistant.",
    description:
      "Engineered a full-stack Human Resource Management System across 28 backend modules and 76 MongoDB models covering recruitment, attendance, leave, payroll, performance, and offboarding, complete with multi-level approvals, Socket.IO notifications, and tool-calling AI assistance.",
    problem:
      "Mid-sized teams struggle with fragmented spreadsheets for attendance, tax deductions, and multi-stage leave approvals. The platform unifies workforce data under strict role-based permissions.",
    built: [
      "Payroll engine converting attendance, overtime, unpaid leave, loans, and expenses into monthly payslips with income tax, EOBI/PESSI, and provident fund",
      "Scope-based CASL RBAC across 4 roles with Manager/HR/Admin approval workflows, audit logs, and Socket.IO alerts",
      "Permission-aware OpenAI/Gemini tool-calling assistant plus 215 Vitest/Supertest files and Playwright E2E coverage",
    ],
    learned:
      "Enforcing CASL abilities at both route middleware and AI tool-execution layers prevents data leaks across role boundaries.",
    role: "Full Stack MERN Developer",
    timeline: "Production system",
    year: 2026,
    category: "MERN Stack",
    tags: ["MongoDB", "Express.js", "React", "Node.js", "CASL", "Socket.IO"],
    image: "/projects/elvara-hrm.webp",
    gallery: [],
    live: "https://hrm-system-beta.vercel.app/login",
    repo: "https://github.com/Mhamza159/hrm-system",
    featured: true,
  },
  {
    id: "grand-horizon",
    index: "02",
    title: "Grand Horizon",
    summary:
      "Cross-platform hotel management system with offline-first local/cloud sync, atomic room locking, and 255 Jest tests.",
    description:
      "Built and shipped a unified React codebase to web, Windows (Electron), and Android (Capacitor) for hotel guests and staff, backed by an offline-first sync engine, MongoDB ACID transactions, and JWT refresh-token rotation.",
    problem:
      "Hospitality front desks cannot halt check-ins during internet outages, yet concurrent bookings risk double-assigning rooms once connections recover.",
    built: [
      "Offline-first sync engine between local hotel server and cloud with last-write-wins conflict resolution",
      "Atomic room locking, idempotency keys, and MongoDB transactions eliminating double bookings",
      "JWT refresh-token rotation, token revocation, tamper-proof audit logs, and 255 Jest integration tests",
    ],
    learned:
      "Pairing idempotency keys with MongoDB multi-document transactions makes retried sync mutations safe under flaky hotel networks.",
    role: "Full Stack MERN Developer",
    timeline: "Production system",
    year: 2026,
    category: "MERN Stack",
    tags: ["MongoDB", "Express.js", "React", "Electron", "Capacitor", "Jest"],
    image: "/projects/grand-horizon.webp",
    gallery: [],
    live: "https://hotel-management-system-six-topaz.vercel.app/",
    repo: "https://github.com/Mhamza159/Hotel-Management-System",
    featured: false,
  },
  {
    id: "world-wise-tour",
    index: "03",
    title: "World Wise Tour",
    summary:
      "Single-page travel log where explorers pin visited cities on an interactive map and record trip notes.",
    description:
      "Built a single-page application (SPA) with a simulated authentication flow allowing users to register cities they have traveled to and store structured trip details. Fetches city metadata and coordinates from external APIs with clear loading and error boundaries, paired with a city list and interactive map-based interface.",
    problem:
      "Travelers tracking destinations across spreadsheets lose geographical context and trip notes. The goal was to pair a fast list view with a live interactive map so adding, inspecting, and deleting city logs feels immediate.",
    built: [
      "Interactive map-and-sidebar split layout with React Router URL state sync",
      "Context API + reducer store managing cities, loading states, and authentication",
      "Geolocation integration to center the map and pre-fill city coordinates",
    ],
    learned:
      "Synchronizing map coordinates in URL search parameters eliminates prop drilling and keeps deep-linked city views bookmarkable across page reloads.",
    role: "Solo developer",
    timeline: "3 weeks",
    year: 2025,
    category: "React",
    tags: ["React", "Context API", "React Router", "Geolocation API"],
    image: "/projects/world-wise-tour.webp",
    gallery: [],
    live: "https://worldwisetour.vercel.app/",
    repo: "https://github.com/Mhamza159/World-Wise-Project",
    featured: false,
  },
  {
    id: "vybe-ecommerce",
    index: "04",
    title: "VYBE E-Commerce",
    summary:
      "Full-stack storefront with product filtering, cart, Cash on Delivery checkout, order tracking, and JWT admin panel.",
    description:
      "Built a server-rendered and API-backed e-commerce platform with Node.js, Express.js, MongoDB, and EJS featuring catalog filtering, persistent cart workflows, Cash on Delivery checkout, order tracking, and a JWT-protected admin dashboard.",
    problem:
      "Small retail storefronts need fast catalog browsing, reliable order state tracking, and straightforward inventory management without heavy third-party SaaS lock-in.",
    built: [
      "Product catalog filtering, shopping cart management, and Cash on Delivery checkout flow",
      "End-to-end order tracking backed by structured MongoDB schemas",
      "JWT-secured admin dashboard for product CRUD and order status management",
    ],
    learned:
      "Separating customer checkout validation from JWT-protected admin routes keeps server-rendered Express apps clean and auditable.",
    role: "Solo developer",
    timeline: "3 weeks",
    year: 2025,
    category: "MERN Stack",
    tags: ["Node.js", "Express.js", "MongoDB", "EJS", "JWT"],
    image: null,
    gallery: [],
    live: null,
    repo: "https://github.com/Mhamza159/VYBE",
    featured: false,
  },
  {
    id: "github-profile-viewer",
    index: "05",
    title: "GitHub Profile Viewer",
    summary:
      "Lookup tool for searching GitHub developers and inspecting repositories, followers, and bio metadata.",
    description:
      "Developed a responsive web application using HTML, CSS, and vanilla JavaScript integrated with the GitHub REST API to look up developer profiles, surface key account metrics, and display recent repositories cleanly.",
    problem:
      "Quickly evaluating a developer's open-source activity on GitHub requires navigating multiple tabs. This interface consolidates profile stats and top repositories into one focused view.",
    built: [
      "Asynchronous fetch pipeline against the GitHub REST API with graceful 404 handling",
      "Responsive profile summary card showing followers, repos, bio, and join date",
      "Direct repository links with clean fallback states when fields are missing",
    ],
    learned:
      "Handling API rate limits and missing user fields explicitly prevents broken layouts and makes error states understandable to users.",
    role: "Solo developer",
    timeline: "1 week",
    year: 2023,
    category: "JavaScript",
    tags: ["HTML", "CSS", "JavaScript", "GitHub API"],
    image: "/projects/github-profile-viewer.webp",
    gallery: [],
    live: "https://git-hub-profile-viewer-tan.vercel.app/",
    repo: "https://github.com/Mhamza159/GitHub-Profile-Viewer",
    featured: false,
  },
  {
    id: "rest-countries-api",
    index: "06",
    title: "REST Countries API",
    summary:
      "Country explorer with live search, region filtering, border navigation, and light/dark theme support.",
    description:
      "Developed a responsive web application integrated with the REST Countries API to search and explore country details including flags, population, region, capital, currencies, and bordering nations, complete with a Dark/Light theme switcher.",
    problem:
      "Browsing 250+ nations with nested border codes requires instant client-side filtering and clear visual hierarchy so users can jump between neighboring countries effortlessly.",
    built: [
      "Live search input combined with region-wise dropdown filtering",
      "Detail view resolving ISO border codes into clickable neighbor links",
      "Persistent Light / Dark mode toggle with accessible contrast",
    ],
    learned:
      "Normalizing country code lookups into a fast dictionary map makes border-country navigation instantaneous without extra network round trips.",
    role: "Solo developer",
    timeline: "2 weeks",
    year: 2024,
    category: "JavaScript",
    tags: ["HTML", "CSS", "JavaScript", "REST API"],
    image: "/projects/rest-countries-api.webp",
    gallery: [],
    live: "https://rest-api-countries-theta.vercel.app/",
    repo: "https://github.com/Mhamza159/REST_API_COUNTRIES",
    featured: false,
  },
  {
    id: "image-finder",
    index: "07",
    title: "Image Finder",
    summary:
      "Fast keyword-based stock photo browser powered by a third-party image search API.",
    description:
      "Built a clean visual discovery tool in HTML, CSS, and JavaScript that queries a third-party Image Search API and renders responsive masonry-like result grids with pagination support.",
    problem:
      "Searching high-resolution photography often suffers from sluggish layout shifts. The goal was to render predictable image frames with smooth pagination.",
    built: [
      "Debounced keyword search with dynamic Load More pagination",
      "Responsive CSS grid preserving aspect ratios across viewport sizes",
      "Direct external links to full-resolution source photography",
    ],
    learned:
      "Setting explicit container aspect ratios before image load prevents jarring layout jumps when scanning search results.",
    role: "Solo developer",
    timeline: "1 week",
    year: 2023,
    category: "JavaScript",
    tags: ["JavaScript", "HTML", "CSS", "Search API"],
    image: "/projects/image-finder.webp",
    gallery: [],
    live: "https://image-finder-green.vercel.app/",
    repo: "https://github.com/Mhamza159/Image-Finder",
    featured: false,
  },
  {
    id: "pizza-house",
    index: "08",
    title: "Pizza House",
    summary:
      "Account-free pizza ordering app with Redux cart state, priority upgrades, and order ID lookup.",
    description:
      "Developed a responsive pizza ordering application where users browse a live remote menu, customize cart quantities, place delivery orders without creating an account, mark orders as priority, and track existing orders by unique ID.",
    problem:
      "Checkout flows with mandatory registration create unnecessary friction for quick food orders. This app streamlines menu-to-checkout into a three-step flow with persistent order tracking.",
    built: [
      "Redux Toolkit cart slice handling add, remove, quantity updates, and totals",
      "React Router loaders and actions for menu fetching and order submission",
      "Live order lookup by ID with post-placement priority upgrade support",
    ],
    learned:
      "Co-locating data fetching with React Router loaders simplifies loading states and eliminates waterfall effects inside route components.",
    role: "Solo developer",
    timeline: "2 weeks",
    year: 2024,
    category: "React",
    tags: ["React", "Redux Toolkit", "React Router", "Tailwind CSS"],
    image: "/projects/pizza-house.webp",
    gallery: [],
    live: "https://pizzahouse-nu.vercel.app/",
    repo: "https://github.com/Mhamza159/Pizza-house",
    featured: false,
  },
  {
    id: "far-away-travel",
    index: "09",
    title: "Far Away Travel",
    summary:
      "Persistent packing checklist for trips with sorting, completion stats, and localStorage sync.",
    description:
      "Built a travel packing checklist application using React JS with Local Storage persistence so items remain intact across reloads. Users can add quantities, toggle packed status, sort by input/description/status, and clear lists.",
    problem:
      "Trip preparation spans days and devices, so losing checklist state on refresh breaks trust. Persistent client storage keeps packing progress reliable offline.",
    built: [
      "Controlled item creation form with quantity and description validation",
      "Derived completion percentage bar and multi-criteria sorting",
      "Automatic Local Storage synchronization on checklist mutations",
    ],
    learned:
      "Computing totals and percentages as derived state instead of storing redundant counters prevents state sync bugs.",
    role: "Solo developer",
    timeline: "1 week",
    year: 2024,
    category: "React",
    tags: ["React", "JavaScript", "Local Storage", "CSS"],
    image: "/projects/far-away-travel.webp",
    gallery: [],
    live: "https://farawaytravel.vercel.app/",
    repo: "https://github.com/Mhamza159/Far-Away-Travel",
    featured: false,
  },
  {
    id: "eat-n-split",
    index: "10",
    title: "Eat-N-Split",
    summary:
      "Lightweight bill-splitting utility tracking shared dining balances between friends.",
    description:
      "Created an interactive expense-sharing app in React JS where users add friends, log shared bills, specify who paid, and automatically see net balances indicating who owes whom.",
    problem:
      "Group meals leave messy mental math about partial payments. A focused split calculator makes settling balances transparent in seconds.",
    built: [
      "Friend directory with live balance indicators per contact",
      "Constrained bill calculator enforcing paid-by-user and friend-share math",
      "Clean two-panel selection workflow with zero clutter",
    ],
    learned:
      "Lifting selected-friend state cleanly and resetting form inputs via component keys keeps split forms predictable.",
    role: "Solo developer",
    timeline: "1 week",
    year: 2024,
    category: "React",
    tags: ["React", "JavaScript", "State Management", "CSS"],
    image: "/projects/eat-n-split.webp",
    gallery: [],
    live: "https://eatandsplit-ten.vercel.app/",
    repo: "https://github.com/Mhamza159/Eat-And-Split",
    featured: false,
  },
  {
    id: "buy-popcorn",
    index: "11",
    title: "Buy Popcorn",
    summary:
      "Movie discovery & personal rating library synced with external film data and localStorage.",
    description:
      "Developed a movie discovery application in React JS integrated with a film API for real-time title search, interactive star ratings, runtime summaries, and a persistent Local Storage watchlist.",
    problem:
      "Tracking movies you want to watch alongside personal ratings shouldn't require bloated accounts. This app pairs fast film lookup with a private, persistent watchlist.",
    built: [
      "AbortController-backed search preventing race conditions on rapid typing",
      "Reusable custom star-rating component with keyboard accessibility",
      "Persistent watched-movies list calculating average IMDb vs user ratings",
    ],
    learned:
      "Cleaning up in-flight fetch requests with AbortController eliminates stale search results when users type quickly.",
    role: "Solo developer",
    timeline: "2 weeks",
    year: 2024,
    category: "React",
    tags: ["React", "Movie API", "Custom Hooks", "Local Storage"],
    image: "/projects/buy-popcorn.webp",
    gallery: [],
    live: "https://codingmasterweb.in/",
    repo: "https://github.com/Mhamza159/Movie-App",
    featured: false,
  },
];
