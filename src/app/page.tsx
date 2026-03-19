import Link from "next/link";
import ProjectsGrid from "@/components/ProjectsGrid";
import { projects } from "@/lib/projects";

export default function Home() {
  const liveCount = projects.filter((p) => p.status === "live").length;

  return (
    <div className="min-h-screen bg-warm-50">
      {/* Header */}
      <header className="border-b border-warm-200 bg-gradient-to-b from-warm-100/60 to-warm-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                {/* Foundry logo mark */}
                <div className="w-10 h-10 rounded-xl bg-warm-900 flex items-center justify-center flex-shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                    <path d="M2 17l10 5 10-5"/>
                    <path d="M2 12l10 5 10-5"/>
                  </svg>
                </div>
                <div>
                  <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-warm-900 leading-none tracking-tight">
                    Foundry
                  </h1>
                </div>
              </div>
              <p className="text-warm-600 text-base sm:text-lg max-w-lg leading-relaxed">
                Autonomous micro-SaaS, shipped while you sleep. An AI pipeline that turns ideas into live products.
              </p>
            </div>

            {/* Right side: stats + about link */}
            <div className="flex flex-col items-start sm:items-end gap-3">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-warm-900 bg-white border border-warm-200 px-3 py-1.5 rounded-full">
                  {liveCount} products live
                </span>
                <span className="text-sm font-semibold text-warm-900 bg-white border border-warm-200 px-3 py-1.5 rounded-full">
                  {projects.length} total
                </span>
              </div>
              <Link
                href="/about"
                className="text-sm font-semibold text-forge-500 hover:text-forge-600 transition-colors flex items-center gap-1"
              >
                How it works →
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <ProjectsGrid />
      </main>

      {/* Footer */}
      <footer className="border-t border-warm-200 bg-warm-50 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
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
          <Link href="/about" className="text-warm-500 text-sm hover:text-warm-900 transition-colors">
            About the system
          </Link>
        </div>
      </footer>
    </div>
  );
}
