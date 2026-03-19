export type ProjectStatus = "live" | "building" | "queued";

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  status: ProjectStatus;
  url?: string;
  color: string;
  iconBg: string;
  iconFg: string;
  icon: string; // SVG path(s)
}

export const projects: Project[] = [
  {
    id: "demoseed",
    name: "DemoSeed",
    tagline: "Realistic demo data in 30 seconds",
    description:
      "Generate believable fake users, transactions, and activity logs for any app demo. One command, production-quality data.",
    category: "Developer Tools",
    status: "live",
    url: "https://demoseed.vercel.app",
    color: "cyan",
    iconBg: "rgba(6, 182, 212, 0.12)",
    iconFg: "#0891B2",
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 5.625c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125"/>`,
  },
  {
    id: "isitup",
    name: "IsItUp",
    tagline: "Uptime monitoring with instant SMS alerts",
    description:
      "Know the moment your site goes down. Monitors endpoints every minute and texts you before your customers notice.",
    category: "SMB Tools",
    status: "live",
    url: "https://isitup.vercel.app",
    color: "green",
    iconBg: "rgba(34, 197, 94, 0.12)",
    iconFg: "#16A34A",
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>`,
  },
  {
    id: "teamzones",
    name: "TeamZones",
    tagline: "Real-time timezone dashboard for distributed teams",
    description:
      "See your whole team at a glance — who's online, what time it is for them, and when overlap windows are.",
    category: "Developer Tools",
    status: "live",
    url: "https://teamzones.vercel.app",
    color: "indigo",
    iconBg: "rgba(99, 102, 241, 0.12)",
    iconFg: "#4F46E5",
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253"/>`,
  },
  {
    id: "allclear",
    name: "AllClear",
    tagline: "Sanctions & due diligence screening",
    description:
      "Screen individuals and entities against global sanctions lists and watchlists. Compliance-grade results in seconds.",
    category: "Developer Tools",
    status: "live",
    url: "https://allclear-app.vercel.app",
    color: "rose",
    iconBg: "rgba(244, 63, 94, 0.12)",
    iconFg: "#E11D48",
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"/>`,
  },
  {
    id: "buildcast",
    name: "BuildCast",
    tagline: "Weather decision engine for construction crews",
    description:
      "Translates forecasts into concrete work decisions. Know exactly which days to schedule concrete pours, roofing, and crane ops.",
    category: "SMB Tools",
    status: "live",
    url: "https://buildcast-app.vercel.app",
    color: "amber",
    iconBg: "rgba(245, 158, 11, 0.12)",
    iconFg: "#D97706",
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z"/>`,
  },
  {
    id: "labelready",
    name: "LabelReady",
    tagline: "FDA-compliant nutrition labels for food businesses",
    description:
      "Enter your recipe, get a print-ready nutrition facts panel. Handles all FDA formatting rules automatically.",
    category: "SMB Tools",
    status: "live",
    url: "https://labelready.vercel.app",
    color: "emerald",
    iconBg: "rgba(16, 185, 129, 0.12)",
    iconFg: "#059669",
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"/>`,
  },
  // Pipeline
  {
    id: "zipscope",
    name: "ZipScope",
    tagline: "US Census demographic reports for real estate agents",
    description:
      "Paste a zip code, get a beautifully formatted demographic brief: income, age, growth trends, and buyer personas.",
    category: "SMB Tools",
    status: "building",
    color: "violet",
    iconBg: "rgba(139, 92, 246, 0.12)",
    iconFg: "#7C3AED",
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"/>`,
  },
  {
    id: "rateradar",
    name: "RateRadar",
    tagline: "Real-time currency monitoring dashboard",
    description:
      "Track exchange rates across 150+ currencies with custom alerts when your threshold is crossed.",
    category: "SMB Tools",
    status: "queued",
    color: "sky",
    iconBg: "rgba(14, 165, 233, 0.12)",
    iconFg: "#0284C7",
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941"/>`,
  },
  {
    id: "solarcast",
    name: "SolarCast",
    tagline: "Solar production forecasting for panel owners",
    description:
      "Predict your daily solar output based on real weather forecasts. Know when to run heavy appliances.",
    category: "SMB Tools",
    status: "queued",
    color: "yellow",
    iconBg: "rgba(234, 179, 8, 0.12)",
    iconFg: "#CA8A04",
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"/>`,
  },
  {
    id: "holidaygrid",
    name: "HolidayGrid",
    tagline: "Team holiday intelligence dashboard",
    description:
      "See public holidays across every country your team is in, overlaid on a single calendar. No more missed OOOs.",
    category: "Developer Tools",
    status: "queued",
    color: "pink",
    iconBg: "rgba(236, 72, 153, 0.12)",
    iconFg: "#DB2777",
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"/>`,
  },
  {
    id: "pricemap",
    name: "PriceMap",
    tagline: "Tax-correct pricing for 40+ countries",
    description:
      "Enter your base price, get a full international pricing table with VAT, GST, and local tax applied automatically.",
    category: "Developer Tools",
    status: "queued",
    color: "teal",
    iconBg: "rgba(20, 184, 166, 0.12)",
    iconFg: "#0D9488",
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>`,
  },
  {
    id: "reviewtone",
    name: "ReviewTone",
    tagline: "Code review culture intelligence dashboard",
    description:
      "Analyze your PR comments for tone, clarity, and review latency. Surface patterns before they become culture debt.",
    category: "Developer Tools",
    status: "queued",
    color: "orange",
    iconBg: "rgba(249, 115, 22, 0.12)",
    iconFg: "#EA580C",
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z"/>`,
  },
];

export const liveProjects = projects.filter((p) => p.status === "live");
export const pipelineProjects = projects.filter((p) => p.status !== "live");
