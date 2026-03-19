"use client";

import { Project } from "@/lib/projects";

const delayClasses = [
  "animation-delay-0",
  "animation-delay-50",
  "animation-delay-100",
  "animation-delay-150",
  "animation-delay-200",
  "animation-delay-250",
  "animation-delay-300",
  "animation-delay-350",
  "animation-delay-400",
  "animation-delay-450",
  "animation-delay-500",
  "animation-delay-550",
];

interface ProjectCardProps {
  project: Project;
  index: number;
}

function StatusBadge({ status }: { status: Project["status"] }) {
  if (status === "live") {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-700 border border-green-200">
        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
        Live
      </span>
    );
  }
  if (status === "building") {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
        Building
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-warm-100 text-warm-500 border border-warm-200">
      <span className="w-1.5 h-1.5 rounded-full bg-warm-400" />
      Queued
    </span>
  );
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const delay = delayClasses[index % delayClasses.length];
  const isLive = project.status === "live";

  const cardContent = (
    <div
      className={`group relative rounded-2xl border border-warm-200 bg-white overflow-hidden h-full flex flex-col transition-all duration-300 ease-out animate-scale-in ${delay} ${
        isLive ? "cursor-pointer hover:border-warm-300 hover:shadow-lg hover:shadow-warm-200/60" : "opacity-80"
      }`}
      style={
        isLive
          ? {
              transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)",
              transformStyle: "preserve-3d",
            }
          : undefined
      }
      onMouseMove={
        isLive
          ? (e) => {
              const el = e.currentTarget;
              const rect = el.getBoundingClientRect();
              const x = (e.clientX - rect.left) / rect.width - 0.5;
              const y = (e.clientY - rect.top) / rect.height - 0.5;
              el.style.transform = `perspective(1000px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg) scale(1.02)`;
            }
          : undefined
      }
      onMouseLeave={
        isLive
          ? (e) => {
              e.currentTarget.style.transform =
                "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";
            }
          : undefined
      }
    >
      {/* Hover overlay */}
      {isLive && (
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br from-transparent via-transparent to-white/30" />
      )}

      <div className="p-5 flex flex-col gap-3 flex-1">
        {/* Top row: icon + status */}
        <div className="flex items-start justify-between">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
            style={{ background: project.iconBg }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke={project.iconFg}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              dangerouslySetInnerHTML={{ __html: project.icon }}
            />
          </div>
          <StatusBadge status={project.status} />
        </div>

        {/* Name + tagline */}
        <div>
          <h3 className="font-display font-bold text-warm-900 text-lg leading-snug line-clamp-1">
            {project.name}
          </h3>
          <p className="text-warm-600 text-sm mt-1 line-clamp-2 leading-relaxed">
            {project.tagline}
          </p>
        </div>

        {/* Category */}
        <div className="mt-auto pt-3 border-t border-warm-100 flex items-center justify-between">
          <span className="text-xs text-warm-400 font-medium">{project.category}</span>
          {isLive && (
            <span className="text-xs font-semibold text-forge-500 group-hover:translate-x-0.5 transition-transform duration-200">
              Visit →
            </span>
          )}
        </div>
      </div>
    </div>
  );

  if (isLive && project.url) {
    return (
      <a href={project.url} target="_blank" rel="noopener noreferrer" className="block h-full">
        {cardContent}
      </a>
    );
  }

  return <div className="h-full">{cardContent}</div>;
}
