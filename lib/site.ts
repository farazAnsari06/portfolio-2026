// All content comes from Faraz's resume (Nov 2026). Edit here to update the site.

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://faraz-portfolio-six.vercel.app"
).replace(/\/$/, "");

export const profile = {
  name: "Faraz Ansari",
  firstName: "Faraz",
  role: "Full-Stack Software Engineer",
  shortRole: "Full-stack engineer",
  location: "Mumbai, Maharashtra, India",
  city: "Mumbai",
  email: "raibansari919@gmail.com",
  phone: "+91 93720 86854",
  phoneHref: "+919372086854",
  stack: "React, React Native, Node.js and MongoDB",
  summary:
    "Full-Stack Software Engineer with about 2 years of experience shipping scalable web and mobile products across the stack: React.js, Next.js, React Native and TypeScript on the front end, with Node.js, Express.js, MongoDB, JWT auth and WebSockets on the back end.",
  seeking: "Seeking full-stack or frontend-leaning software engineering roles.",
};

export const links = {
  linkedin: "https://www.linkedin.com/in/faraz-ansari-794608367/",
  leetcode: "https://leetcode.com/u/raibansari919/",
  tuf: "https://takeuforward.org/profile/faraz06",
  company: "https://www.ary-soft.com/",
};

export const seo = {
  title: "Faraz Ansari | Full-Stack Software Engineer (React, Next.js, Node.js)",
  description:
    "Faraz Ansari is a full-stack software engineer in Mumbai building web and mobile products with React, Next.js, React Native, TypeScript, Node.js and MongoDB. Led frontend architecture for the XJOINS ETL platform.",
  keywords: [
    "Faraz Ansari",
    "Faraz Ansari portfolio",
    "full-stack developer Mumbai",
    "full-stack software engineer",
    "React developer",
    "Next.js developer",
    "React Native developer",
    "Node.js developer",
    "MERN stack developer",
    "frontend engineer India",
    "TypeScript",
    "MongoDB",
    "AG Grid",
    "React Flow",
  ],
};

export const stats = [
  { value: "2", suffix: "yrs", label: "Shipping web and mobile products" },
  { value: "3", suffix: "", label: "Production products delivered" },
  { value: "$1k", suffix: "/yr", label: "Licence cost removed with a custom grid" },
  { value: "250", suffix: "+", label: "DSA problems solved" },
];

export const pillars = [
  {
    icon: "grid",
    title: "Frontend architecture.",
    text: "Component-driven React and Next.js apps that stay fast with large datasets and async rendering.",
  },
  {
    icon: "phone",
    title: "Mobile, end to end.",
    text: "Production React Native apps with smooth Reanimated motion, even on low-end devices.",
  },
  {
    icon: "server",
    title: "APIs that hold up.",
    text: "Node.js, Express and MongoDB services with JWT auth, REST design and live WebSocket updates.",
  },
];

export const experience = {
  title: "Software Engineer (Full-Stack)",
  company: "Arysoft Global Services Pvt. Ltd.",
  companyUrl: links.company,
  start: "2024-04",
  end: "2026-02",
  period: "Apr 2024 – Feb 2026",
};

export type Project = {
  slug: string;
  name: string;
  kind: string;
  url: string;
  domain: string;
  points: string[];
  stack: string[];
  highlight?: { value: string; label: string };
};

export const projects: Project[] = [
  {
    slug: "xjoins",
    name: "XJOINS",
    kind: "Enterprise ETL and data integration platform",
    url: "https://xjoins.com/",
    domain: "xjoins.com",
    points: [
      "Led end-to-end frontend architecture with React.js, TanStack Query, AG Grid, Handsontable and React Flow for a data-driven ETL interface handling large datasets with optimised async rendering.",
      "Engineered a custom AG Grid implementation (multi-select, pivot tables, Excel-style filtering) that replaced a paid grid solution.",
      "Built an in-browser Excel editor and preview tool on Handsontable with ribbon-style formatting, filtering and cell editing.",
      "Designed a scalable node-based workflow canvas with React Flow to visualise and manage complex data pipelines.",
    ],
    stack: ["React.js", "TanStack Query", "AG Grid", "Handsontable", "React Flow"],
    highlight: { value: "~$1,000", label: "saved per year in licensing" },
  },
  {
    slug: "aryventory",
    name: "Aryventory",
    kind: "Inventory management and GST billing app",
    url: "https://aryventory.com/",
    domain: "aryventory.com",
    points: [
      "Built a cross-platform React Native app for mobile and electronics retailers covering inventory, stock tracking, barcode workflows, GST billing and product management.",
      "Integrated REST APIs for inventory, billing, sales and customer management with reliable data synchronisation.",
      "Worked across the stack with Node.js, Express.js and MongoDB-backed APIs, including JWT-based authentication flows.",
      "Created reusable components and Context API state management for maintainability and code reuse.",
    ],
    stack: ["React Native", "Node.js", "Express.js", "MongoDB", "JWT"],
  },
  {
    slug: "school-management",
    name: "School Management System",
    kind: "React Native school app",
    url: "https://goschoolify.com/",
    domain: "goschoolify.com",
    points: [
      "Built attendance tracking, timetable scheduling and a real-time parent and student portal for grades and assignments, using WebSockets for live updates.",
      "Implemented a live map and bus-tracking UI, with animations optimised in React Native Reanimated for smooth performance on low-end devices.",
    ],
    stack: ["React Native", "WebSockets", "Reanimated"],
  },
];

export const skillGroups = [
  { name: "Frontend", items: ["React.js", "Next.js", "React Native", "Redux Toolkit", "Context API", "GSAP", "React Native Reanimated"] },
  { name: "Backend", items: ["Node.js", "Express.js", "RESTful APIs", "JWT Authentication", "WebSockets"] },
  { name: "Languages", items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"] },
  { name: "Data", items: ["MongoDB", "PostgreSQL", "AG Grid", "Handsontable", "React Flow"] },
  { name: "Tools", items: ["Git", "GitHub", "Postman", "Swagger", "Figma"] },
];

export const practices = [
  "REST API design and integration",
  "Component-driven architecture",
  "Async and performance optimisation",
  "Responsive, mobile-first UI",
];

export const education = {
  degree: "Bachelor of Computer Applications (BCA)",
  school: "Tilak Maharashtra Vidyapeeth, Pune",
  period: "2023 – 2026",
};

export const learning = {
  title: "DSA and algorithms",
  period: "Feb 2024 – present",
  text: "Solved 250+ problems on LeetCode and Take U Forward (TUF), with ongoing practice to keep problem-solving and CS fundamentals sharp.",
};

export const nav = [
  { id: "top", label: "Overview" },
  { id: "work", label: "Work" },
  { id: "stack", label: "Stack" },
  { id: "about", label: "About" },
];
