"use client";

import { useState } from "react";
import { projects, Project } from "@/lib/projects";
import ProjectCard from "./ProjectCard";

type Filter = "all" | "live" | "building" | "queued";

export default function ProjectsGrid() {
  const [filter, setFilter] = useState<Filter>("all");

  const filtered: Project[] =
    filter === "all" ? projects : projects.filter((p) => p.status === filter);

  const counts = {
    all: projects.length,
    live: projects.filter((p) => p.status === "live").length,
    building: projects.filter((p) => p.status === "building").length,
    queued: projects.filter((p) => p.status === "queued").length,
  };

  const tabs: { key: Filter; label: string }[] = [
    { key: "all", label: "All" },
    { key: "live", label: "Live" },
    { key: "building", label: "Building" },
    { key: "queued", label: "Queued" },
  ];

  return (
    <div>
      {/* Filter tabs */}
      <div className="flex flex-wrap items-center gap-1 mb-6 sm:mb-8">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all duration-150 flex items-center gap-2 ${
              filter === tab.key
                ? "bg-warm-900 text-white"
                : "text-warm-500 hover:text-warm-900 hover:bg-warm-100"
            }`}
          >
            {tab.label}
            <span
              className={`text-xs px-1.5 py-0.5 rounded-md font-bold ${
                filter === tab.key
                  ? "bg-white/20 text-white"
                  : "bg-warm-100 text-warm-400"
              }`}
            >
              {counts[tab.key]}
            </span>
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </div>
  );
}
