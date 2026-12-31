import { booking as bookingPage } from "./screens.js"; // embedded, see data/screens.js
import { business as businessPage } from "./screens.js"; // embedded, see data/screens.js
import { chat as chatPage } from "./screens.js"; // embedded, see data/screens.js
import { store as storePage } from "./screens.js"; // embedded, see data/screens.js
import { tasks as tasksPage } from "./screens.js"; // embedded, see data/screens.js
import { workdesk as workdeskPage } from "./screens.js"; // embedded, see data/screens.js

// Everything the page says about Swetha lives here.
// Edit this file and the 3D scenes, the cards and the skill list all follow.

export const CONTACT = {
  name: "Swetha J",
  firstName: "Swetha",
  role: "Full Stack Web Developer",
  focus: "WordPress, React & Spring Boot",
  intro:
    "Web Developer with 2 years of experience building responsive websites and web apps with WordPress, WooCommerce, React.js, Next.js, Spring Boot and MySQL. Focused on clean, mobile-friendly design, fast page loads and well-tested features, from planning and building to debugging and deploying for clients.",
  email: "swethajanarthanan1@gmail.com",
  phone: "+91 7200278877",
  location: "Lakshmangudi, Thiruvarur District, Tamil Nadu",
  languages: "Tamil (fluent), English (fluent)",
  github: "https://github.com/Swetha162004",
  linkedin: "https://www.linkedin.com/in/swetha-janarthanan-2904872b0",
};

export const EXPERIENCE = [
  {
    period: "Aug 2024 – Aug 2026",
    title: "WordPress Developer",
    place: "Amigo Webster",
    points: [
      "Developed and maintained WordPress websites based on client project requirements.",
      "Built and customized pages and layouts with Elementor; added store features with WooCommerce and plugins.",
      "Delivered website updates and responsive page designs using HTML and CSS.",
      "Wrote custom code snippets and CSS to extend themes and plugins for client needs.",
      "Debugged layout and plugin issues and tested every change on desktop and mobile before publishing.",
    ],
  },
  {
    period: "Jul 2024 – Jan 2025",
    title: "Full Stack Java Developer Intern",
    place: "Izeon Innovative Pvt. Ltd., Chennai",
    points: ["Trained in HTML, CSS, Bootstrap, JavaScript, Core Java, Spring Boot and MySQL."],
  },
];

export const EDUCATION = [
  { period: "Pursuing", title: "Master of Computer Applications (MCA)", place: "Correspondence" },
  {
    period: "2021 – 2024",
    title: "B.Sc. Computer Science",
    place: "Sulthana Abdullah Rowther College for Women, Thiruvarur · 80%",
  },
  { period: "2019 – 2020", title: "Class XII", place: "St. Joseph Girls Hr. Sec. School, Mannargudi · 71%" },
  { period: "2017 – 2018", title: "Class X", place: "Govt. Girls Hr. Sec. School, Koothanallur · 43%" },
];

// The printed resume. Projects and skills are added from the lists below.
export const RESUME = {
  role: `${CONTACT.role}: ${CONTACT.focus}`,
  summary: CONTACT.intro,
  sections: [
    { title: "Experience", items: EXPERIENCE },
    { title: "Education", items: EDUCATION.slice(0, 2) },
  ],
};

// The example a visitor can load into the job match.
export const SAMPLE_JOB =
  "Full stack web developer. You build responsive pages with React and TypeScript, write REST APIs in Spring Boot, work with MySQL, and maintain WordPress and WooCommerce sites. Git is required. Docker is a plus.";

// ring: 0 = inner orbit, 2 = outer orbit in the hero solar system.
// A skill without a ring appears only in the skill list.
export const SKILLS = [
  { id: "html", name: "HTML5", group: "Frontend", ring: 0, use: "The structure of every page." },
  { id: "css", name: "CSS3", group: "Frontend", ring: 0, use: "Layout, spacing and responsive styles." },
  { id: "js", name: "JavaScript (ES6+)", group: "Frontend", ring: 0, use: "Makes pages react to clicks and input." },
  { id: "react", name: "React.js", group: "Frontend", ring: 0, use: "Builds screens from reusable parts." },
  { id: "next", name: "Next.js", group: "Frontend", ring: 0, use: "React pages with routing and server rendering." },
  { id: "tailwind", name: "Tailwind CSS", group: "Frontend", ring: 0, use: "Styling written next to the markup." },
  { id: "bootstrap", name: "Bootstrap", group: "Frontend", use: "Ready-made grid and components." },
  { id: "responsive", name: "Responsive Design", group: "Frontend", use: "One page that fits phones, tablets and desktops." },
  { id: "spring", name: "Spring Boot", group: "Backend & APIs", ring: 1, use: "Java backends and REST APIs." },
  { id: "java", name: "Core Java", group: "Backend & APIs", use: "The language behind the Spring Boot work." },
  { id: "node", name: "Node.js", group: "Backend & APIs", ring: 1, use: "JavaScript on the server." },
  { id: "express", name: "Express.js", group: "Backend & APIs", ring: 1, use: "Routes and APIs for Node.js apps." },
  { id: "rest", name: "REST APIs", group: "Backend & APIs", use: "How the screens and the server exchange data." },
  { id: "jwt", name: "JWT Auth", group: "Backend & APIs", use: "Signed tokens that keep users logged in." },
  { id: "socket", name: "Socket.io", group: "Backend & APIs", use: "Sends messages to the screen in real time." },
  { id: "php", name: "PHP", group: "Backend & APIs", use: "Custom code for WordPress." },
  { id: "wordpress", name: "WordPress", group: "CMS & E-Commerce", ring: 2, use: "Client websites that are easy to update." },
  { id: "elementor", name: "Elementor", group: "CMS & E-Commerce", ring: 2, use: "Custom pages and layouts for WordPress." },
  { id: "woocommerce", name: "WooCommerce", group: "CMS & E-Commerce", ring: 2, use: "Products, cart and orders in WordPress." },
  { id: "plugins", name: "Plugin Customization", group: "CMS & E-Commerce", use: "Code snippets and CSS that extend themes and plugins." },
  { id: "seo", name: "On-Page SEO", group: "CMS & E-Commerce", use: "Titles, headings and content that search engines can read." },
  { id: "mysql", name: "MySQL", group: "Database", ring: 1, use: "Tables for users, orders and bookings." },
  { id: "sql", name: "SQL Queries", group: "Database", use: "Reading, joining and updating data." },
  { id: "mongodb", name: "MongoDB", group: "Database", ring: 1, use: "Flexible records, such as tasks." },
  { id: "claude", name: "Claude Code", group: "AI Development Tools", ring: 2, use: "An AI coding agent in the terminal." },
  { id: "antigravity", name: "Google Antigravity", group: "AI Development Tools", use: "An AI-first code editor." },
  { id: "codex", name: "OpenAI Codex", group: "AI Development Tools", use: "A coding agent for contained tasks." },
  { id: "copilot", name: "GitHub Copilot", group: "AI Development Tools", use: "Code suggestions while typing." },
  { id: "prompt", name: "Prompt Engineering", group: "AI Development Tools", use: "Clear instructions that get useful AI results." },
  { id: "git", name: "Git", group: "Tools & Practices", use: "Tracks every change to the code." },
  { id: "github", name: "GitHub", group: "Tools & Practices", ring: 2, use: "Stores and shares the code." },
  { id: "postman", name: "Postman", group: "Tools & Practices", use: "Sends test requests to APIs." },
  { id: "vscode", name: "VS Code", group: "Tools & Practices", use: "The daily code editor." },
  { id: "figma", name: "Figma", group: "Tools & Practices", use: "Screen designs before the code." },
  { id: "devtools", name: "Chrome DevTools", group: "Tools & Practices", use: "Finds layout and speed problems." },
  { id: "hosting", name: "Hostinger / cPanel", group: "Tools & Practices", ring: 2, use: "Hosting, domains and databases." },
  { id: "vercel", name: "Vercel", group: "Tools & Practices", ring: 2, use: "Hosts React and Next.js sites." },
  { id: "oops", name: "OOPS", group: "Tools & Practices", use: "Organises code into classes and objects." },
  { id: "agile", name: "Agile", group: "Tools & Practices", use: "Small steps with regular feedback." },
];

export const SKILL_BY_ID = Object.fromEntries(SKILLS.map((s) => [s.id, s]));
export const SKILL_GROUPS = [...new Set(SKILLS.map((s) => s.group))];

// stack: the order a request travels through the project. The beams follow it.
// tab: the short name used on buttons.
// image: a tall capture of the home page, from data/screens. It scrolls on the device.
// shape: "screen" (laptop) or "phone".
export const PROJECTS = [
  {
    id: "store",
    title: "E-Commerce Store",
    tab: "Store",
    kind: "Online shop",
    description: "Full-stack store with cart, checkout and an admin dashboard. Shoppers can search, filter and sort products, use a coupon and track their order.",
    points: ["Product search, filters and sorting", "Cart, coupon, checkout and order tracking", "Demo user and admin login", "Simulated test payment"],
    stack: ["react", "rest", "jwt", "spring", "mysql"],
    link: "https://frontend-jade-seven-oz4a5qfzu5.vercel.app/",
    linkText: "live site",
    code: "https://github.com/Swetha162004/swetha-ecommerce-store",
    image: storePage,
    shape: "screen",
  },
  {
    id: "workdesk",
    title: "WorkDesk HRMS",
    tab: "WorkDesk",
    kind: "Employee management",
    description: "One workspace for employees, attendance, leave, payroll and reports, with Admin, Manager and Employee roles.",
    points: ["Employee directory and attendance", "Leave approval", "Payroll with payslips and a holiday calendar", "Reports with CSV export"],
    stack: ["react", "rest", "jwt", "spring", "mysql"],
    link: "https://frontend-8egg.vercel.app/",
    linkText: "live site",
    code: "https://github.com/Swetha162004/swetha-workdesk-hrms",
    image: workdeskPage,
    imageNote: "The live site runs in demo mode.",
    shape: "screen",
  },
  {
    id: "booking",
    title: "Booking Website",
    tab: "Booking",
    kind: "Slot booking with admin dashboard",
    description: "Users find a salon, clinic, turf or hall, pick a date and a free time slot, and get a confirmation. The admin dashboard shows bookings and reports.",
    points: ["Search with category, price and rating", "Date and time slot booking", "Coupon and simulated test payment", "Admin dashboard with CSV export"],
    stack: ["react", "jwt", "node", "express", "mysql"],
    link: "https://frontend-q7w5.vercel.app/",
    linkText: "live site",
    code: "https://github.com/Swetha162004/swetha-booking-website",
    image: bookingPage,
    imageNote: "The live site runs in demo mode.",
    shape: "screen",
  },
  {
    id: "tasks",
    title: "Task Manager App",
    tab: "Tasks",
    kind: "Kanban board",
    description: "Create, edit and track tasks with due dates, and drag them across a Kanban board with four stages.",
    points: ["Drag-and-drop Kanban board", "Filters by project, priority and person", "Calendar with due dates", "Analytics and CSV export"],
    stack: ["react", "node", "express", "mongodb"],
    link: "https://frontend-vkop.vercel.app/",
    linkText: "live site",
    code: "https://github.com/Swetha162004/swetha-task-manager",
    image: tasksPage,
    imageNote: "The live site runs in demo mode.",
    shape: "screen",
  },
  {
    id: "chat",
    title: "Chat App",
    tab: "Chat",
    kind: "Real-time messaging",
    description: "One-to-one and group chats with real-time messages, typing indicator, online status and read receipts.",
    points: ["Real-time messages with Socket.io", "One-to-one and group chats", "Typing indicator, online status and read receipts", "Reactions, replies and dark mode"],
    stack: ["react", "jwt", "node", "express", "socket", "mongodb"],
    link: "https://frontend-1sfa.vercel.app/",
    linkText: "live site",
    code: "https://github.com/Swetha162004/swetha-realtime-chat",
    image: chatPage,
    imageNote: "The live site runs in demo mode, so replies are simulated.",
    shape: "screen",
  },
  {
    id: "business",
    title: "Business Website",
    tab: "Business",
    kind: "Sample project",
    description: "A temporary sample: a small shop website in WordPress, with pages in Elementor and products in WooCommerce.",
    points: ["Custom pages with Elementor", "Products and cart with WooCommerce", "Layout for phone and desktop"],
    stack: ["wordpress", "elementor", "woocommerce", "php"],
    image: businessPage,
    imageNote: "Sample project and picture, to be replaced.",
    sample: true, // Left out of the resume.
    shape: "screen",
  },
];

// About: six steps that spiral from the idea to a live site.
export const WORK_STEPS = [
  {
    id: "plan",
    name: "Plan",
    hand: "I talk with you, write down the pages and decide what the first version must do.",
    ai: "AI turns my notes into a task list and points out cases I may have missed.",
    result: "A short list of pages and features",
  },
  {
    id: "design",
    name: "Design",
    hand: "I sketch the layout and set the colours, type and phone view.",
    ai: "AI gives me a few layout directions fast. I pick one and rework it.",
    result: "A screen you can react to",
  },
  {
    id: "build",
    name: "Screens",
    hand: "I build the pages in React, Next.js or WordPress with Elementor, and connect real data.",
    ai: "AI drafts the repeat parts, such as forms and tables. I read each one before it stays.",
    result: "Working pages on every screen size",
  },
  {
    id: "api",
    name: "API & data",
    hand: "I design the tables, the login and the rules for who can do what.",
    ai: "AI helps with queries and validation. Permissions and data design stay with me.",
    result: "Safe, connected data",
  },
  {
    id: "test",
    name: "Test",
    hand: "I test every change on desktop and mobile before it is published.",
    ai: "AI looks for bugs and unusual inputs. I confirm each one and fix it.",
    result: "Fewer surprises after launch",
  },
  {
    id: "launch",
    name: "Launch",
    hand: "I set up the domain, hosting and database, then watch the first days.",
    ai: "AI helps me read logs and find the cause when something breaks.",
    result: "Your site, live",
  },
];

// Contact: the stations a visitor can choose. phrase goes into their email.
export const NEEDS = [
  { id: "website", name: "Website", phrase: "a website" },
  { id: "shop", name: "Online shop", phrase: "an online shop" },
  { id: "booking", name: "Booking", phrase: "a booking system" },
  { id: "dashboard", name: "Dashboard", phrase: "an admin dashboard" },
  { id: "wordpress", name: "WordPress", phrase: "a WordPress site" },
  { id: "updates", name: "Site updates", phrase: "updates to my current site" },
];

// Skills: what happens behind one click. A stop without text is skipped.
export const STOPS = [
  { id: "screen", name: "Screen", tech: "React.js, Next.js" },
  { id: "login", name: "Login", tech: "JWT Auth" },
  { id: "api", name: "API", tech: "Spring Boot, Node.js" },
  { id: "data", name: "Database", tech: "MySQL, MongoDB" },
  { id: "result", name: "Result", tech: "React.js" },
];

export const FLOWS = [
  {
    id: "order",
    name: "Place an order",
    stops: {
      screen: "The customer checks the cart, adds a coupon and places the order.",
      login: "A signed token shows who the customer is.",
      api: "The server checks the price, the coupon and the stock.",
      data: "The order and its items are saved together.",
      result: "The customer sees the order and can track it.",
    },
  },
  {
    id: "slot",
    name: "Book a slot",
    stops: {
      screen: "The user picks a date and a free time.",
      api: "The server checks that the slot is still free.",
      data: "The booking is saved, so nobody else can take that slot.",
      result: "The user gets a confirmation, and the admin sees the booking.",
    },
  },
  {
    id: "page",
    name: "Open a page",
    stops: {
      screen: "The visitor opens a link on a phone or a computer.",
      api: "The server works out which content this page needs.",
      data: "Only the needed rows are read, so the page stays fast.",
    },
  },
];
