export const skillGroups = [
  { id: "frontend", label: "frontend" },
  { id: "state", label: "state" },
  { id: "integrations", label: "integrations" },
  { id: "ai", label: "AI" },
  { id: "hosting", label: "hosting" },
  { id: "tooling", label: "tooling" },
] as const;

export type SkillGroup = (typeof skillGroups)[number]["id"];

export type Skill = {
  id: string;
  name: string;
  group: SkillGroup;
  note: string;
};

export const skills: Skill[] = [
  {
    id: "react",
    name: "React",
    group: "frontend",
    note: "Web interfaces. Most of the product UI is React.",
  },
  {
    id: "react-native",
    name: "React Native",
    group: "frontend",
    note: "Mobile apps. Same component model, shipped on a phone.",
  },
  {
    id: "nextjs",
    name: "Next.js",
    group: "frontend",
    note: "Web apps with routing and server rendering.",
  },
  {
    id: "typescript",
    name: "TypeScript",
    group: "frontend",
    note: "Typed JavaScript on the current web and mobile projects.",
  },
  {
    id: "javascript",
    name: "JavaScript",
    group: "frontend",
    note: "The language under the interfaces, extensions, and tools.",
  },
  {
    id: "expo",
    name: "Expo",
    group: "frontend",
    note: "React Native toolchain for building and shipping the mobile apps.",
  },
  {
    id: "recharts",
    name: "Recharts",
    group: "frontend",
    note: "Charts inside React screens.",
  },
  {
    id: "framer",
    name: "Framer",
    group: "frontend",
    note: "Motion on the web. Framer Motion for the transitions and the caret on this page.",
  },
  {
    id: "officejs",
    name: "Office.js",
    group: "frontend",
    note: "Office add-in UI. The task pane and ribbon inside Word, Excel, or Outlook.",
  },
  {
    id: "zustand",
    name: "Zustand",
    group: "state",
    note: "Client state. Used when component state starts getting passed through too many files.",
  },
  {
    id: "react-query",
    name: "React Query",
    group: "state",
    note: "Server state. Fetching, cache, and retries instead of a pile of effects.",
  },
  {
    id: "context",
    name: "Context API",
    group: "state",
    note: "Shared React state when a store would be more library than the problem needs.",
  },
  {
    id: "convex",
    name: "Convex",
    group: "integrations",
    note: "Backend and realtime data, queried from the client.",
  },
  {
    id: "rest",
    name: "REST APIs",
    group: "integrations",
    note: "HTTP APIs. Built and consumed.",
  },
  {
    id: "clerk",
    name: "Clerk",
    group: "integrations",
    note: "Authentication. Sign-in, sessions, and user management.",
  },
  {
    id: "supabase",
    name: "Supabase",
    group: "integrations",
    note: "Postgres, auth, and storage behind the app.",
  },
  {
    id: "firebase",
    name: "Firebase",
    group: "integrations",
    note: "Backend services and the client SDKs that talk to them.",
  },
  {
    id: "resend",
    name: "Resend",
    group: "integrations",
    note: "Transactional email sent from the app.",
  },
  {
    id: "revenuecat",
    name: "RevenueCat",
    group: "integrations",
    note: "Subscriptions and purchases on the mobile apps.",
  },
  {
    id: "langchain",
    name: "LangChain",
    group: "ai",
    note: "Chains and tools around language models.",
  },
  {
    id: "google-genai",
    name: "Google GenAI",
    group: "ai",
    note: "Image generation with Google's GenAI APIs.",
  },
  {
    id: "claude",
    name: "Claude",
    group: "ai",
    note: "Anthropic models, wired into the product.",
  },
  {
    id: "gpt",
    name: "GPT",
    group: "ai",
    note: "OpenAI models, wired into the product.",
  },
  {
    id: "gemini",
    name: "Gemini",
    group: "ai",
    note: "Google models, wired into the product.",
  },
  {
    id: "jev",
    name: "Jev",
    group: "ai",
    note: "Integrations around the model stack.",
  },
  {
    id: "azure",
    name: "Azure",
    group: "hosting",
    note: "Microsoft cloud. Apps and services hosted there.",
  },
  {
    id: "netlify",
    name: "Netlify",
    group: "hosting",
    note: "Web hosting and deploys.",
  },
  {
    id: "vercel",
    name: "Vercel",
    group: "hosting",
    note: "Hosting for the Next.js apps.",
  },
  {
    id: "fasthosts",
    name: "Fasthosts",
    group: "hosting",
    note: "Sites hosted on Fasthosts.",
  },
  {
    id: "hostinger",
    name: "Hostinger",
    group: "hosting",
    note: "Sites hosted on Hostinger.",
  },
  {
    id: "git",
    name: "Git",
    group: "tooling",
    note: "Version control for every project.",
  },
  {
    id: "github",
    name: "GitHub",
    group: "tooling",
    note: "Repos, reviews, and the remote the projects live on.",
  },
  {
    id: "azure-devops",
    name: "Azure DevOps",
    group: "tooling",
    note: "Boards, repos, and pipelines.",
  },
  {
    id: "cicd",
    name: "CI/CD",
    group: "tooling",
    note: "Automated build and release.",
  },
  {
    id: "jest",
    name: "Jest",
    group: "tooling",
    note: "Unit tests.",
  },
  {
    id: "vite",
    name: "Vite",
    group: "tooling",
    note: "Dev server and bundler.",
  },
  {
    id: "codex",
    name: "Codex",
    group: "tooling",
    note: "Coding agent in the workflow.",
  },
  {
    id: "claude-code",
    name: "Claude Code",
    group: "tooling",
    note: "Coding agent in the workflow.",
  },
  {
    id: "copilot",
    name: "GitHub Copilot",
    group: "tooling",
    note: "Completion in the editor.",
  },
  {
    id: "store-releases",
    name: "App Store & Play Store",
    group: "tooling",
    note: "Shipping the mobile builds. Release to both stores.",
  },
];
