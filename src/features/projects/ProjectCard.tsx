import type { Project } from "./project.types";

import { memo } from "react";
import { ExternalLink, Github, Images } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  index: number;
  onOpenGallery: (project: Project) => void;
}

const IMG_WIDTH = 640;
const IMG_HEIGHT = 300;

export const ProjectCard = memo(function ProjectCard({
  project,
  index,
  onOpenGallery,
}: ProjectCardProps) {
  const cover = project.images[0];
  const titleId = `${project.slug}-title`;

  return (
    <article
      aria-labelledby={titleId}
      className="project-card group flex flex-col overflow-hidden border border-neutral-800 bg-neutral-950/60 text-left backdrop-blur-sm transition-colors hover:border-neutral-600"
      id={project.slug}
      style={{ animationDelay: `${index * 120}ms` }}
    >
      {cover && (
        <button
          aria-label={`Open ${project.name} screenshots`}
          className="relative block aspect-[32/15] w-full cursor-zoom-in overflow-hidden border-b border-neutral-800"
          type="button"
          onClick={() => onOpenGallery(project)}
        >
          <img
            alt={cover.alt}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            decoding="async"
            height={IMG_HEIGHT}
            // The first card is usually above the fold on desktop.
            loading={index === 0 ? "eager" : "lazy"}
            src={cover.src}
            width={IMG_WIDTH}
          />
        </button>
      )}

      <div className="flex flex-1 flex-col gap-3 p-4">
        <header className="flex items-baseline justify-between gap-2">
          <h3
            className="bg-neutral-100 px-2 font-semibold text-black"
            id={titleId}
          >
            {project.name}
          </h3>
          <time
            className="text-[13px] text-neutral-400"
            dateTime={String(project.year)}
          >
            {project.year}
          </time>
        </header>

        <p className="text-neutral-300">{project.description}</p>

        <ul aria-label="Technologies" className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="border border-neutral-800 px-1.5 text-[12px] text-neutral-400"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-4 pt-1 text-sm">
          {project.repositoryUrl && (
            <a
              className="inline-flex items-center gap-1.5 text-blue-500 underline underline-offset-2 hover:text-blue-400"
              href={project.repositoryUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              <Github aria-hidden="true" size={14} />
              Source code
            </a>
          )}
          {project.liveUrl && (
            <a
              className="inline-flex items-center gap-1.5 text-blue-500 underline underline-offset-2 hover:text-blue-400"
              href={project.liveUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              <ExternalLink aria-hidden="true" size={14} />
              {project.liveLabel ?? "Live site"}
            </a>
          )}
          {project.images.length > 0 && (
            <button
              className="inline-flex cursor-pointer items-center gap-1.5 text-blue-500 underline underline-offset-2 hover:text-blue-400"
              type="button"
              onClick={() => onOpenGallery(project)}
            >
              <Images aria-hidden="true" size={14} />
              Screenshots ({project.images.length})
            </button>
          )}
        </div>
      </div>
    </article>
  );
});
