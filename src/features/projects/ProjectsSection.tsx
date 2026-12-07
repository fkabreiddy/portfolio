import type { Project } from "./project.types";

import { lazy, Suspense, useCallback, useState } from "react";

import { ProjectCard } from "./ProjectCard";
import { projects } from "./projects.data";

import { Section } from "@/components/ui/Section";

const ProjectGallery = lazy(() => import("./ProjectGallery"));

export function ProjectsSection() {
  // A single gallery for the whole section instead of one per card.
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  // Stable callbacks so memoized cards don't re-render when the gallery opens.
  const openGallery = useCallback(
    (project: Project) => setActiveProject(project),
    [],
  );
  const closeGallery = useCallback(() => setActiveProject(null), []);

  return (
    <Section className="w-[90%]" id="projects" title="Projects I've built">
      <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            index={index}
            project={project}
            onOpenGallery={openGallery}
          />
        ))}
      </div>

      {activeProject && (
        <Suspense fallback={null}>
          <ProjectGallery
            images={activeProject.images}
            title={activeProject.name}
            onClose={closeGallery}
          />
        </Suspense>
      )}
    </Section>
  );
}
