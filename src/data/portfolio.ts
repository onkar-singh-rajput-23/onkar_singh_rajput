import type {
  Project,
  Skill,
  Testimonial,
  Experience,
  Education,
  Certification,
} from "../types";

export const projects: Project[] = [
  // From the resume: production work at ixigo
  {
    id: 1,
    title: "ixigo Hotels SDK: Native Booking Funnel",
    featured: true,
    description:
      "Built ixigo's native Hotels booking funnel in SwiftUI, replacing the web flow: Home, Search Results, Hotel Detail, Room Selection, Booking Review and Confirmation. Rebuilt the Search Results Page with an Apple-style glass UI, filters and an interactive map view, then shipped the funnel as a multi-host SDK that is live in the Flights, Trains, ConfirmTkt and AbhiBus apps.",
    icon: "bed",
    demo: "hotels-funnel",
    accent: ["#4f46e5", "#0ea5e9"],
    technologies: ["SwiftUI", "UIKit", "Swift Concurrency", "MVVM"],
    metrics: [
      { label: "Live In", value: "4 Apps" },
      { label: "Role", value: "SDE 1 (iOS)" },
      { label: "Type", value: "Production SDK" },
    ],
  },
  {
    id: 2,
    title: "ixigo Rewards SDK",
    featured: true,
    description:
      "Built the ixigo Rewards SDK from scratch as a reusable module shared across ixigo's apps, reducing duplicated work between teams and boosting user engagement and retention.",
    screens: [
      "/work/rewards/01-scratch-card.webp",
      "/work/rewards/03-reward.webp",
      "/work/rewards/02-card-stack.webp",
    ],
    icon: "gift",
    accent: ["#f59e0b", "#db2777"],
    technologies: ["SwiftUI", "UIKit", "Swift"],
    metrics: [
      { label: "Period", value: "2025" },
      { label: "Role", value: "iOS Intern" },
      { label: "Type", value: "Reusable SDK" },
    ],
  },
  {
    id: 3,
    title: "Flights App: UI Automation & Spotlight Onboarding",
    featured: true,
    description:
      "Drove UI automation for the ixigo Flights app: added accessibility identifiers across search, autocompleter, results, detail and review screens and wrote functional XCUITest suites. Also designed a modular Spotlight onboarding system with tracked-flight, Web Check-in and PNR flows.",
    screens: [
      "/work/flights/01-search.webp",
      "/work/flights/02-autocompleter.webp",
      "/work/flights/03-results.webp",
    ],
    icon: "plane",
    accent: ["#0d9488", "#4f46e5"],
    technologies: ["XCUITest", "SwiftUI", "UIKit"],
    metrics: [
      { label: "Testing Efficiency", value: "+30%" },
      { label: "New-user Retention", value: "+15%" },
      { label: "Period", value: "2025" },
    ],
  },
  // From the resume: personal projects
  {
    id: 4,
    title: "Weather App",
    description:
      "Real-time, location-based weather and forecasts in a native SwiftUI app, with an interactive, easy-to-navigate UI.",
    image: "/assets/weather.webp",
    technologies: ["SwiftUI", "CoreLocation", "WeatherAPI"],
    githubUrl: "https://github.com/onkar-singh-rajput-23",
    metrics: [
      { label: "Date", value: "May 2025" },
      { label: "Platform", value: "iOS" },
      { label: "Framework", value: "SwiftUI" },
    ],
  },
  {
    id: 5,
    title: "Online Voting System",
    description:
      "OTP-secured voting for people living away from their home constituency, with a real-time officer dashboard to track voting progress and constituency-specific voter dashboards.",
    image: "/assets/votingsystem.webp",
    technologies: [
      "React.js",
      "Django",
      "TypeScript",
      "PostgreSQL",
      "Material-UI",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/onkar-singh-rajput-23",
    metrics: [
      { label: "Period", value: "Jan 15 - Jan 31, 2025" },
      { label: "Auth", value: "OTP-based" },
      { label: "Database", value: "PostgreSQL" },
    ],
  },
  // Not on the resume: kept from the earlier site
  {
    id: 6,
    title: "Sidekick: Multi-Agent Personal Assistant",
    description:
      "Created an autonomous multi-agent system designed to execute complex, multi-step tasks. Employs a self-evaluation system with Worker and Evaluator agents. Agents can browse the web using Playwright, execute Python scripts, manage files, and perform web searches.",
    image: "/assets/Aimultiagent.webp",
    technologies: ["LangGraph", "LangChain", "Playwright", "Python"],
    githubUrl: "https://github.com/onkar-singh-rajput-23",
    metrics: [
      { label: "Period", value: "Sep - Oct 2025" },
      { label: "Type", value: "Self Learning" },
      { label: "Agents", value: "Multi-Agent" },
    ],
  },
  {
    id: 7,
    title: "AI Trading Floor: Multi-Model Stock Trading Simulation",
    description:
      "Provides a real-time portfolio tracking system with a visually appealing Gradio-based dashboard. Uses Model Context Protocol (MCP) server architecture to manage account and market data. Enables detailed analytics for tracking profit and loss metrics effectively.",
    image: "/assets/aiAgentTrading.webp",
    technologies: ["MCP", "LLM", "Agentic AI", "Gradio", "Python"],
    githubUrl: "https://github.com/onkar-singh-rajput-23",
    metrics: [
      { label: "Date", value: "October 2025" },
      { label: "Type", value: "Self Learning" },
      { label: "Architecture", value: "MCP Server" },
    ],
  },
  {
    id: 8,
    title: "Distributed Agent Network: Self-Replicating AI System",
    description:
      "Breaks new ground by creating a self-replicating AI system where agents autonomously generate other agents with unique personalities. Application scope includes multi-perspective brainstorming, emergent behavior research, and scalable agent networks with parallel processing techniques.",
    image: "/assets/multiagent.webp",
    technologies: ["Autogen", "Python", "Distributed Systems"],
    githubUrl: "https://github.com/onkar-singh-rajput-23",
    metrics: [
      { label: "Period", value: "Sep - Oct 2025" },
      { label: "Type", value: "Self Learning" },
      { label: "Focus", value: "AI Research" },
    ],
  },
  {
    id: 9,
    title: "E-Commerce Website",
    description:
      "Built a full-stack e-commerce platform with user authentication using JWT and OAuth, role-based access control for customers and admins. Implemented search, filters, and personalized recommendations with a responsive UI using Tailwind CSS and Material-UI.",
    image: "/assets/e-commerce.webp",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Tailwind CSS",
      "Material-UI",
    ],
    githubUrl: "https://github.com/onkar-singh-rajput-23",
    metrics: [
      { label: "Period", value: "May 25 - Jul 1, 2024" },
      { label: "Auth", value: "JWT + OAuth" },
      { label: "Stack", value: "MERN" },
    ],
  },
];

export const skills: Skill[] = [
  // Follows the resume's Technical Skills, in display order within each group.
  { name: "SwiftUI", category: "iOS" },
  { name: "Swift", category: "iOS" },
  { name: "UIKit", category: "iOS" },
  { name: "MVVM", category: "iOS" },
  { name: "Swift Concurrency", category: "iOS" },
  { name: "XCTest / XCUITest", category: "iOS" },
  { name: "React.js", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "Python", category: "backend" },
  { name: "Django", category: "backend" },
  { name: "Git / GitHub / GitLab", category: "tools" },
  { name: "Xcode", category: "tools" },

  // iOS - additional
  { name: "Combine", category: "iOS" },
  { name: "Lottie", category: "iOS" },
  { name: "Swift Package Manager", category: "iOS" },

  // Web
  { name: "Next.js", category: "frontend" },
  { name: "JavaScript", category: "frontend" },
  { name: "HTML/CSS", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "Material-UI", category: "frontend" },

  // Languages, backend and databases
  { name: "C++", category: "backend" },
  { name: "C", category: "backend" },
  { name: "Firestore", category: "backend" },
  { name: "PostgreSQL", category: "backend" },
  { name: "Node.js", category: "backend" },
  { name: "Express.js", category: "backend" },
  { name: "MongoDB", category: "backend" },
  { name: "SQL", category: "backend" },

  // AI & ML
  { name: "Machine Learning", category: "AI and Machine Learning" },
  { name: "Deep Learning", category: "AI and Machine Learning" },
  { name: "Pandas", category: "AI and Machine Learning" },
  { name: "NumPy", category: "AI and Machine Learning" },
  { name: "scikit-learn", category: "AI and Machine Learning" },
  { name: "OpenCV", category: "AI and Machine Learning" },
  { name: "Agentic AI", category: "AI and Machine Learning" },
  { name: "LangChain", category: "AI and Machine Learning" },
  { name: "LangGraph", category: "AI and Machine Learning" },
  { name: "Autogen", category: "AI and Machine Learning" },

  // Tools
  { name: "Docker", category: "tools" },
  { name: "Power BI", category: "tools" },
  { name: "AutoCAD", category: "tools" },

  // Soft skills
  { name: "Problem Solving", category: "soft" },
  { name: "Teamwork", category: "soft" },
  { name: "Leadership", category: "soft" },
  { name: "Management", category: "soft" },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Team Member",
    role: "Kabaddi Club",
    company: "IIT Jodhpur",
    rating: 5,
    text: "As Secretary of Kabaddi Club, Onkar demonstrated excellent leadership and management skills, organizing events and building team spirit throughout the year.",
  },
  {
    id: 2,
    name: "Colleague",
    role: "iOS Development Team",
    company: "ixigo",
    rating: 5,
    text: "Onkar's work on the comprehensive Rewards SDK for our Flights, Trains, Bus, and Hotel platforms has been exceptional. His UI Automation project and reusable Onboarding System significantly enhanced our development workflow.",
  },
  {
    id: 3,
    name: "Project Lead",
    role: "Development Team",
    company: "KbCloudtech",
    rating: 5,
    text: "The Mandir Management System developed by Onkar showcased his ability to handle complex requirements. His implementation of Firestore and role-based access control was excellent.",
  },
];

export const experiences: Experience[] = [
  {
    id: 1,
    title: "Software Development Engineer 1 (iOS)",
    company: "ixigo, Gurugram",
    period: "Jan 2026 - Present",
    description: [
      "Built ixigo's native Hotels booking funnel in SwiftUI, replacing the web flow: Home, Search Results, Hotel Detail, Room Selection, Booking Review and Confirmation, with animated loaders, error states and deep-link sharing",
      "Owned the Search Results Page rebuild with an Apple-style glass UI: full filter sheet, inline filters, price chips, near-me search, search-within and an interactive map view with synced cards",
      "Shipped the Hotels SDK as a multi-host module: integrated it into the Flights app, added tab-bar host support, and took it live in Trains, ConfirmTkt and AbhiBus behind a remote switch with a web fallback",
      "Built offers & rewards across the funnel: backend-driven offer strips, Pay at Hotel and zero-payment rate-plan chips, coupon apply messages, and a combined discount & Hotel Cash summary",
      "Re-architected the SDK's analytics: routed logging through the host app, built a single attribution rule for funnel source/subsource, and tagged native events so the native vs. web A/B test could be measured",
      "Revamped the Hotels home & search form: upcoming trips, recent searches, AI widget, Hotel Cash, bank offers, festive theming, travellers & age selector, and separate long and hourly stay search",
      "Kept the SDK lean and stable: set up its CI pipeline and regular releases, moved illustrations to a CDN, dropped direct third-party dependencies, guarded duplicate navigation and added safe decoding",
    ],
    technologies: ["SwiftUI", "UIKit", "Swift Concurrency", "MVVM"],
  },
  {
    id: 2,
    title: "Software Development Intern (iOS)",
    company: "ixigo, Gurugram",
    period: "Jun 2025 - Jan 2026",
    description: [
      "Built the ixigo Rewards SDK from scratch as a reusable module, reducing duplicated work across ixigo's apps and boosting user engagement and retention",
      "Drove UI automation for the Flights app: added accessibility identifiers across search, autocompleter, results, detail and review screens and wrote functional test suites, improving testing efficiency by 30%",
      "Designed a modular Spotlight onboarding system with tracked-flight, Web Check-in and PNR onboarding flows, increasing new-user retention by 15%",
      "Built the hotel cross-sell in the Flights app (Lottie animations, rating view), redesigned Hotels home widgets and promo text, and integrated Adjust attribution events between the Hotels SDK and host app",
      "Contributed components (IXTab, IXChip, IXInlineAlert) to the shared SwiftUI iOS Design SDK, later adding configurable frame rate and render size to its Lottie wrapper",
    ],
    technologies: ["SwiftUI", "UIKit", "XCUITest"],
  },
  {
    id: 3,
    title: "Software Development Intern",
    company: "KbCloudtech (Remote)",
    period: "May 2024 - Jul 2024",
    description: [
      "Engineered a Mandir Management System for temple events, donations and volunteer coordination",
      "Firestore real-time sync gave a 25% performance boost",
      "Role-based access control and optimized API calls improved scalability by 20%",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Firestore", "MUI", "Tailwind CSS"],
  },
  {
    id: 4,
    title: "Secretary",
    kind: "leadership",
    company: "Kabaddi Club, IIT Jodhpur",
    period: "September 2022 - April 2023",
    description: [
      "Led the club operations and organized multiple sports events",
      "Managed team coordination and event logistics",
      "Demonstrated leadership and management skills",
      "Built team spirit and increased club participation",
    ],
  },
  {
    id: 5,
    title: "Intra Societal Secretary",
    kind: "leadership",
    company: "Frame-X (Film & Video Making Society), IIT Jodhpur",
    period: "September 2022 - April 2023",
    description: [
      "Coordinated film and video making activities within the society",
      "Organized workshops and creative sessions",
      "Managed society events and inter-society collaborations",
    ],
  },
  {
    id: 6,
    title: "Assistant Head",
    kind: "leadership",
    company: "Varchas Event, IIT Jodhpur",
    period: "Winter 2022",
    description: [
      "Assisted in organizing Varchas, the annual sports fest of IIT Jodhpur",
      "Coordinated with multiple teams for event execution",
      "Managed logistics and participant coordination",
    ],
  },
];

export const education: Education[] = [
  {
    id: 1,
    degree: "Bachelor of Technology",
    institution: "Indian Institute of Technology Jodhpur, Rajasthan",
    period: "2021 - 2025",
    description:
      "Coursework: Data Structures & Algorithms, AI, Machine Learning, Deep Learning, AI in Healthcare, Probability & Stochastic Processes, Linear Algebra",
  },
  {
    id: 2,
    degree: "Board of Intermediate Examination",
    institution:
      "Onkareswar Saraswati Vidya Niketan, Jawahar Nagar, Kanpur Nagar (U.P. Board)",
    period: "2020",
    description: "Higher Secondary Education",
  },
];

export const certifications: Certification[] = [
  {
    id: 1,
    name: "Responsive Web Design",
    issuer: "freeCodeCamp",
    date: "2023",
  },
  {
    id: 2,
    name: "International Conference in Brain Science",
    issuer: "Participation certificate",
    date: "Jan 2023",
  },
  {
    id: 3,
    name: "Agentic AI",
    issuer: "Udemy",
    date: "2023",
  },
];
