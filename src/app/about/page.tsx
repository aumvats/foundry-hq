import Link from "next/link";
import { Fragment } from "react";

const specAgents = [
  {
    name: "Ideator",
    role: "Generates 5 product ideas from a daily brief, market gaps, and API catalog. Scores each on viability, novelty, and build complexity.",
    color: "bg-violet-50 border-violet-200",
    badge: "bg-violet-100 text-violet-700",
    num: "01",
  },
  {
    name: "Critic",
    role: "Scores each idea 0–50 across market fit, technical feasibility, revenue potential, differentiation, and build risk. Only top scorers proceed.",
    color: "bg-indigo-50 border-indigo-200",
    badge: "bg-indigo-100 text-indigo-700",
    num: "02",
  },
  {
    name: "Refiner",
    role: "Takes the winning idea and sharpens the spec: tightens the problem statement, defines the pricing model, identifies required APIs, and writes acceptance criteria.",
    color: "bg-sky-50 border-sky-200",
    badge: "bg-sky-100 text-sky-700",
    num: "03",
  },
  {
    name: "Validator",
    role: "Runs the final spec against a checklist of 20+ quality gates. Checks for missing env vars, undefined pricing, vague UX, and API feasibility.",
    color: "bg-teal-50 border-teal-200",
    badge: "bg-teal-100 text-teal-700",
    num: "04",
  },
];

const buildAgents = [
  {
    name: "Planner",
    budget: "$2",
    role: "Reads the spec and produces a complete implementation plan: file structure, component tree, data models, API routes, and state management strategy.",
    color: "bg-amber-50 border-amber-200",
    badge: "bg-amber-100 text-amber-700",
    num: "01",
  },
  {
    name: "Builder",
    budget: "$15",
    role: "Implements the full Next.js codebase from the plan. TypeScript, Tailwind, all API integrations, auth, database schema, and working UI.",
    color: "bg-orange-50 border-orange-200",
    badge: "bg-orange-100 text-orange-700",
    num: "02",
  },
  {
    name: "QA",
    budget: "$8",
    role: "Runs the app, fixes bugs, checks all routes, validates env vars, scans for localhost fallbacks and placeholder secrets, confirms the build passes.",
    color: "bg-rose-50 border-rose-200",
    badge: "bg-rose-100 text-rose-700",
    num: "03",
  },
  {
    name: "Designer",
    budget: "$8",
    role: "Polishes the UI to a production quality bar: responsive layouts, loading states, error states, empty states, and visual consistency.",
    color: "bg-pink-50 border-pink-200",
    badge: "bg-pink-100 text-pink-700",
    num: "04",
  },
  {
    name: "Optimizer",
    budget: "$5",
    role: "SEO metadata, performance tuning, accessibility audit, image optimization, and a final clean build check before handoff.",
    color: "bg-purple-50 border-purple-200",
    badge: "bg-purple-100 text-purple-700",
    num: "05",
  },
  {
    name: "Deployer",
    budget: "$3",
    role: "Creates the GitHub repo, pushes the codebase, configures Vercel, and deploys. Writes the live URL back for the pipeline to record.",
    color: "bg-green-50 border-green-200",
    badge: "bg-green-100 text-green-700",
    num: "06",
  },
];

const stack = [
  { name: "Next.js 15", desc: "App Router, TypeScript, server components" },
  { name: "Tailwind CSS", desc: "Utility-first styling, responsive by default" },
  { name: "Vercel", desc: "Deployment platform for every product" },
  { name: "GitHub", desc: "Source control, one repo per product" },
  { name: "Linear", desc: "Project tracking across all pipeline stages" },
  { name: "Supabase", desc: "Postgres + auth for products that need it" },
];

const stats = [
  { value: "6", label: "Products live" },
  { value: "10", label: "Specialized agents" },
  { value: "5", label: "Pipeline stages" },
  { value: "$41", label: "Max build budget" },
];

export default function About() {
  return (
    <div className="min-h-screen bg-warm-50">
      {/* Nav */}
      <nav className="border-b border-warm-200 bg-warm-50 sticky top-0 z-10 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-7 h-7 rounded-lg bg-warm-900 flex items-center justify-center transition-transform group-hover:scale-95">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                <path d="M2 17l10 5 10-5"/>
                <path d="M2 12l10 5 10-5"/>
              </svg>
            </div>
            <span className="font-display font-bold text-warm-900">Foundry</span>
          </Link>
          <Link href="/" className="text-sm font-semibold text-warm-500 hover:text-warm-900 transition-colors flex items-center gap-1">
            ← All projects
          </Link>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16">

        {/* Hero */}
        <div className="mb-12 sm:mb-20 animate-fade-up animation-delay-0">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-forge-500/10 border border-forge-500/20 text-forge-600 text-xs font-semibold mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-forge-500" />
            How it works
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-warm-900 leading-tight tracking-tight mb-6">
            An autonomous factory for micro-SaaS products
          </h1>
          <p className="text-warm-600 text-lg leading-relaxed max-w-2xl">
            Foundry is a fully automated pipeline that takes a product idea from concept to live deployment — no manual coding required.
            10 specialized AI agents handle spec writing, planning, building, QA, design, and deployment in sequence.
            The operator reviews specs and approves deploys. Everything else runs itself.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-12 sm:mb-20 animate-fade-up animation-delay-100">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white border border-warm-200 rounded-2xl p-5 text-center">
              <div className="font-display text-3xl font-extrabold text-warm-900 mb-1">{stat.value}</div>
              <div className="text-warm-500 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Section 1: Spec Pipeline */}
        <section className="mb-12 sm:mb-20 animate-fade-up animation-delay-150">
          <div className="mb-8">
            <span className="text-xs font-bold text-warm-400 uppercase tracking-widest">Phase 1</span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-warm-900 mt-2">
              The Spec Pipeline
            </h2>
            <p className="text-warm-600 mt-2 max-w-xl">
              Every product starts with an idea. Four agents collaborate to find, score, refine, and validate the best ones before a single line of code is written.
            </p>
          </div>

          {/* Flow diagram */}
          <div className="flex flex-col sm:flex-row sm:items-stretch gap-2 sm:gap-0 mb-8">
            {specAgents.map((agent, i) => (
              <Fragment key={agent.name}>
                <div className={`flex-1 border rounded-xl p-4 ${agent.color}`}>
                  <div className={`text-xs font-bold px-2 py-0.5 rounded-md inline-block mb-2 ${agent.badge}`}>
                    {agent.num}
                  </div>
                  <div className="font-display font-bold text-warm-900 text-sm mb-1">{agent.name}</div>
                  <p className="text-warm-600 text-xs leading-relaxed">{agent.role}</p>
                </div>
                {i < specAgents.length - 1 && (
                  <>
                    <div className="flex sm:hidden justify-center text-warm-300 text-base">↓</div>
                    <div className="hidden sm:flex items-center justify-center px-1.5 text-warm-300 text-sm flex-shrink-0">→</div>
                  </>
                )}
              </Fragment>
            ))}
          </div>

          <div className="bg-white border border-warm-200 rounded-xl p-5 flex items-start gap-4">
            <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <div>
              <div className="font-semibold text-warm-900 text-sm mb-1">Output: A production-ready spec</div>
              <p className="text-warm-500 text-sm leading-relaxed">
                A structured Markdown document with tagline, problem statement, target user, feature set, API integrations, pricing model, and acceptance criteria. This becomes the single source of truth for the build.
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Build Pipeline */}
        <section className="mb-12 sm:mb-20 animate-fade-up animation-delay-200">
          <div className="mb-8">
            <span className="text-xs font-bold text-warm-400 uppercase tracking-widest">Phase 2</span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-warm-900 mt-2">
              The Build Pipeline
            </h2>
            <p className="text-warm-600 mt-2 max-w-xl">
              Six agents run in sequence on the approved spec. Each has a specific role and budget. They hand off to the next automatically, or pause with a clear reason if something needs human attention.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {buildAgents.map((agent) => (
              <div key={agent.name} className={`border rounded-xl p-5 ${agent.color}`}>
                <div className="flex items-start justify-between mb-3">
                  <div className={`text-xs font-bold px-2 py-0.5 rounded-md ${agent.badge}`}>
                    {agent.num}
                  </div>
                  <span className="text-xs font-semibold text-warm-400 bg-white border border-warm-200 px-2 py-0.5 rounded-full">
                    {agent.budget}
                  </span>
                </div>
                <div className="font-display font-bold text-warm-900 text-base mb-1.5">{agent.name}</div>
                <p className="text-warm-600 text-xs leading-relaxed">{agent.role}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 bg-white border border-warm-200 rounded-xl p-5 flex items-start gap-4">
            <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"/>
              </svg>
            </div>
            <div>
              <div className="font-semibold text-warm-900 text-sm mb-1">When agents pause</div>
              <p className="text-warm-500 text-sm leading-relaxed">
                Any agent can pause the pipeline with a specific reason — missing API credentials, ambiguous spec requirement, or a QA failure that needs human judgement. The operator is notified and can resume from exactly that step.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Operator Workflow */}
        <section className="mb-12 sm:mb-20 animate-fade-up animation-delay-250">
          <div className="mb-8">
            <span className="text-xs font-bold text-warm-400 uppercase tracking-widest">Phase 3</span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-warm-900 mt-2">
              Operator Workflow
            </h2>
            <p className="text-warm-600 mt-2 max-w-xl">
              The operator (human) has two touch points: approving a spec for build, and approving a finished build for deployment. Everything between runs autonomously.
            </p>
          </div>

          <div className="space-y-3">
            {[
              {
                step: "1",
                title: "Morning brief",
                desc: "A daily briefing runs automatically. The operator reviews any new specs (critic-scored, refined, validated) and marks them for build. Killed specs are tracked in Linear as Cancelled.",
                icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"/>`,
              },
              {
                step: "2",
                title: "Pipeline runs overnight",
                desc: "Queued specs are picked up by the orchestrator, which runs them through Planner → Builder → QA → Designer → Optimizer in sequence. Each step is logged. Status is tracked in Linear.",
                icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5"/>`,
              },
              {
                step: "3",
                title: "Deploy approval",
                desc: "When a build completes, the operator runs ./approve.sh <project-id>. This triggers the Deployer agent: GitHub repo created, code pushed, Vercel project deployed. The live URL is recorded automatically.",
                icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"/>`,
              },
              {
                step: "4",
                title: "Pipeline learns",
                desc: "After each build, the Evolver agent analyses QA reports and build notes to propose new rules — patterns to avoid, checks to add. Accepted rules are permanently appended to agent prompts. The system gets better with every build.",
                icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"/>`,
              },
            ].map((item) => (
              <div key={item.step} className="bg-white border border-warm-200 rounded-xl p-5 flex items-start gap-4">
                <div className="w-8 h-8 rounded-lg bg-warm-900 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: item.icon }} />
                </div>
                <div>
                  <div className="font-semibold text-warm-900 text-sm mb-1">{item.title}</div>
                  <p className="text-warm-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Stack */}
        <section className="mb-12 sm:mb-20 animate-fade-up animation-delay-300">
          <div className="mb-8">
            <span className="text-xs font-bold text-warm-400 uppercase tracking-widest">The Stack</span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-warm-900 mt-2">
              Every product, same foundation
            </h2>
            <p className="text-warm-600 mt-2 max-w-xl">
              All Foundry products are built on the same standardized stack. This lets the agents reuse patterns and lets the operator know exactly what to expect.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {stack.map((item) => (
              <div key={item.name} className="bg-white border border-warm-200 rounded-xl p-4 flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-forge-400 mt-2 flex-shrink-0" />
                <div>
                  <div className="font-display font-bold text-warm-900 text-sm">{item.name}</div>
                  <div className="text-warm-500 text-xs mt-0.5 leading-relaxed">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="animate-fade-up animation-delay-350 bg-warm-900 rounded-2xl p-8 sm:p-10 text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-3">
            See what&apos;s been built
          </h2>
          <p className="text-warm-300 mb-6 max-w-sm mx-auto">
            Browse all live products and everything currently in the pipeline.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-forge-500 hover:bg-forge-600 text-white font-semibold text-sm transition-colors"
          >
            View all projects →
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-warm-200 bg-warm-50 mt-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-warm-900 flex items-center justify-center">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                <path d="M2 17l10 5 10-5"/>
                <path d="M2 12l10 5 10-5"/>
              </svg>
            </div>
            <span className="text-warm-600 text-sm font-medium">Foundry</span>
          </div>
          <p className="text-warm-400 text-sm">Built by the pipeline.</p>
        </div>
      </footer>
    </div>
  );
}
