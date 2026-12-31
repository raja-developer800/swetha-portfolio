import {
  SiBootstrap, SiClaude, SiCss, SiElementor, SiExpress, SiFigma, SiGit, SiGithub, SiGithubcopilot,
  SiGooglechrome, SiHostinger, SiHtml5, SiJavascript, SiJsonwebtokens, SiMongodb, SiMysql,
  SiNextdotjs, SiNodedotjs, SiOpenai, SiPhp, SiPostman, SiReact, SiSocketdotio, SiSpringboot, SiTailwindcss,
  SiVercel, SiWoocommerce, SiWordpress,
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import { Boxes, Code, MessageSquareText, MonitorSmartphone, Orbit, Plug, RefreshCw, Search, Table, Waypoints } from "lucide-react";

const ICONS = {
  html: SiHtml5, css: SiCss, js: SiJavascript, react: SiReact, next: SiNextdotjs,
  tailwind: SiTailwindcss, bootstrap: SiBootstrap, responsive: MonitorSmartphone,
  spring: SiSpringboot, java: FaJava, node: SiNodedotjs, express: SiExpress, rest: Waypoints,
  jwt: SiJsonwebtokens, socket: SiSocketdotio, php: SiPhp,
  wordpress: SiWordpress, elementor: SiElementor, woocommerce: SiWoocommerce, plugins: Plug, seo: Search,
  mysql: SiMysql, sql: Table, mongodb: SiMongodb,
  claude: SiClaude, antigravity: Orbit, codex: SiOpenai, copilot: SiGithubcopilot, prompt: MessageSquareText,
  git: SiGit, github: SiGithub, postman: SiPostman, vscode: Code, figma: SiFigma,
  devtools: SiGooglechrome, hosting: SiHostinger, vercel: SiVercel, oops: Boxes, agile: RefreshCw,
};

export default function SkillIcon({ id, size = 20 }) {
  const Icon = ICONS[id];
  return Icon ? <Icon size={size} aria-hidden="true" /> : null;
}
