import { OrbitBackground } from "@/components/layout/OrbitBackground";
import { Divider } from "@/components/ui/Divider";
import { Hero } from "@/features/hero";
import { ProjectsSection } from "@/features/projects";
import { Skills } from "@/features/skills";

export function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <OrbitBackground />
      <main className="relative z-[2] mx-auto flex w-[80%] max-w-7xl flex-col items-center pt-[100px] pb-16">
        <Hero />
        <Divider />
        <Skills />
        <ProjectsSection />
      </main>
    </div>
  );
}
