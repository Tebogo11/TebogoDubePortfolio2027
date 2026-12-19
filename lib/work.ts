export type WorkImage = {
  /** Public path or URL. Leave empty until the file exists — the card shows a placeholder. */
  src: string;
  alt: string;
};

export type WorkItem = {
  id: string;
  title: string;
  dates?: string;
  links: string[];
  summary: string;
  bullets: string[];
  images: WorkImage[];
};

export const experience: WorkItem[] = [
  {
    id: "ikiru",
    title: "Ikiru People – Software Engineer",
    dates: "Dec 2021 – Present",
    links: [
      "https://www.ikirupeople.com/",
      "https://www.talentis.global/recruitment-software/",
    ],
    summary:
      "Recruitment software company behind Talentis, an executive-search platform for finding candidates and managing recruitment workflows.",
    bullets: [
      "Develop and maintain production React and TypeScript recruitment applications, including Talentis, collaborating with engineers, QA, designers and product managers on reusable components and API-backed workflows.",
      "Reduced a workflow from an average of 25 API calls to one using a new bulk endpoint, easing API load; added TanStack Query caching and selective refetching.",
      "Modernised React Context-based state management with Zustand and TanStack Query, separating client state from server data to reduce manual synchronisation.",
      "Built the interface and API integration for AI-assisted candidate search, including loading states, inline errors and status-based system alerts.",
      "Implemented tab-based navigation and detail modals, keeping parent and list views synchronised after edits; resolved navigation, shared-component and data-refresh issues.",
      "Built Recharts candidate analytics and speech-to-text input; developed features supporting GDPR compliance.",
      "Built a Microsoft Word reporting add-in from scratch using Office.js, populating Talentis templates with content controls and nested repeating sections.",
      "Integrated dialog-based authentication and AI summary APIs into the add-in; handled Word feature compatibility and section-break differences during report generation.",
    ],
    images: [
      {
        src: "/experience/ikiru/Ikiru-People-Poster.png",
        alt: "ikiru people-poster",
      },
    ],
  },
  {
    id: "mylabourer",
    title: "MyLabourer – Co-Founder & Lead Engineer",
    dates: "Dec 2024 – Present",
    links: ["https://www.mylabourer.co.uk"],
    summary:
      "Location-based job marketplace connecting labourers with tradespeople, supporting short-notice hiring through dedicated iOS and Android experiences.",
    bullets: [
      "Solely designed, developed and released a two-sided labour marketplace on iOS and Android, owning UI/UX, architecture, backend integration and ongoing maintenance.",
      "Built separate labourer and tradesperson experiences covering job posting, nearby jobs, availability, profiles, candidate discovery and real-time messaging with unread counts.",
      "Built React Native and Convex map discovery with indexed queries, buffering and debounce; reused coordinates, stable pin IDs and pin grouping, retaining results during loading.",
      "Reduced availability lookups from 4,400 to 400 indexed range reads (91%) in a regression scenario covering 400 labourers across 11 dates.",
      "Localised the application across 6 locales covering 5 languages, with automatic device-language detection, persistent preferences and English fallback.",
      "Designed application and invitation records linking candidates to jobs, with backend-checked status transitions driving role-specific screens and in-app/email notifications.",
      "Integrated RevenueCat subscriptions and entitlements with role-specific limits; implemented location search and push notifications.",
      "Migrated from Supabase to Convex and Clerk to simplify TypeScript API development; managed EAS builds, updates, release channels and app-store submissions.",
    ],
    images: [
      {
        src: "/experience/mylabourer/mylabourerposter.png",
        alt: "MyLabourer poster",
      },
      {
        src: "/experience/mylabourer/mylabourer-ui.png",
        alt: "MyLabourer UI",
      },
      {
        src: "/experience/mylabourer/mylabourer-geo.png",
        alt: "MyLabourer Geo search",
      },
      {
        src: "/experience/mylabourer/mylabourer-system-architecture.png",
        alt: "MyLabourer system architecture",
      },
    ],
  },
];

export const projects: WorkItem[] = [
  {
    id: "outfit-ai",
    title: "Outfit AI – React / TypeScript",
    links: ["https://o-ai.co.uk", "https://github.com/Tebogo11/Ai_Template"],
    summary:
      "AI outfit-visualisation app that turns user photos, clothing references and styling preferences into generated outfit images.",
    bullets: [
      "Independently designed and built an outfit-visualisation app using React, Vite, TypeScript, Tailwind CSS, Convex and Clerk, owning image uploads, styling controls and results presentation.",
      "Integrated Google generative AI with scheduled background generation, image storage and real-time status updates, including error feedback and reuse of images within wardrobe sessions.",
    ],
    images: [
      {
        src: "/experience/outfit-ai/outfit-ai-poster.png",
        alt: "Outfit AI Poster",
      },
      {
        src: "/experience/outfit-ai/outfit-ai-system-architecture.png",
        alt: "Outfit AI System Architecture",
      },
    ],
  },
  {
    id: "giggydev",
    title: "GiggyDev – React / Next.js",
    links: [
      "https://giggydev.netlify.app/",
      "https://github.com/Tebogo11/giggyDev",
    ],
    summary:
      "An open-source debugging overlay for React apps built with Vite or Next.js.",
    bullets: [
      "Built and published a TypeScript library that captures console logs and network requests and flags failures directly in the app.",
      "Developed Vite and Next.js integrations that load the overlay during development and use source maps to trace selected UI elements back to their source files.",
      "Built an AI-assisted debugging workflow that uses selected logs, requests and source code to propose fixes developers can review, apply and undo.",
    ],
    images: [
      {
        src: "/experience/giggyDev/widget-preview.png",
        alt: "GiggyDev preview",
      },
      {
        src: "/experience/giggyDev/giggydev-system-architecture.png",
        alt: "GiggyDev System Architecture",
      },
    ],
  },
  {
    id: "ai-chess",
    title: "AI Chess Battles – LLM-driven repo | Jev-driven repo",
    dates: "Nov 2025 – Present",
    links: ["https://github.com/Tebogo11/jevchessbattles"],
    summary: "Pit two LLM-powered bots against each other in a game of chess.",
    bullets: [
      "Built a React and TypeScript chess application using react-chessboard and chess.js, supplying game context and legal moves to Claude, GPT, and Gemini for AI-versus-AI matches.",
      "Added move validation, corrective retries, and fallback handling for invalid model responses.",
      "Created a Next.js variant using TypeSafe AI's Jev, providing game history and legal moves to competing bots and handling structured move choices and probabilities.",
    ],
    images: [
      {
        src: "/experience/jevChess/jevConfigPage.png",
        alt: "AI Chess board Config Page",
      },
      {
        src: "/experience/jevChess/jevInPlay.png",
        alt: "AI Chess board Config Page",
      },
    ],
  },
];
