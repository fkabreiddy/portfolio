import type { Project } from "./project.types";

const img = (folder: string, file: string, alt: string) => ({
  src: `/static/images/${folder}/${file}.webp`,
  alt,
});

export const projects: readonly Project[] = [
  {
    slug: "ephemessage",
    name: "Ephemessage",
    year: 2026,
    description:
      "An ephemeral chat app published on Google Play. No sign-up: create a room with a unique code, share it and chat anonymously with text, images and voice notes. Rooms self-destruct when their timer runs out. I built both the React Native mobile app and the ASP.NET Core real-time API.",
    tags: [
      "React Native",
      "Expo",
      "TypeScript",
      "ASP.NET Core",
      "SignalR",
      "PostgreSQL",
      "Redis",
      "Docker",
    ],
    liveUrl:
      "https://play.google.com/store/apps/details?id=com.chatefimero.com",
    liveLabel: "Google Play",
    images: [
      {
        src: "/static/images/ephemessage/cover.webp",
        alt: "Ephemessage app icon and tagline",
      },
    ],
  },
  {
    slug: "serpentine",
    name: "Serpentine",
    year: 2025,
    description:
      "A real-time chat app similar to Discord, built with ASP.NET Core SignalR and React. Create channels and chat with people in real time.",
    tags: ["C#", "ASP.NET Core", "SignalR", "React", "TypeScript"],
    repositoryUrl: "https://github.com/fkabreiddy/Serpentine",
    images: [
      img("serpentine", "serpentine-home", "Serpentine home screen"),
      img("serpentine", "serpentine-explore", "Serpentine explore channels"),
      img("serpentine", "serpentine-login", "Serpentine login screen"),
    ],
  },
  {
    slug: "portal-recursos",
    name: "Portal Recursos",
    year: 2024,
    description:
      "A platform where teachers upload resources such as links or documents organized by subject, degree and faculty, so students can download them.",
    tags: ["C#", "Blazor", "ASP.NET Core", "EF Core"],
    images: [
      img("portafolio_recursos", "recursos", "Resources list"),
      img("portafolio_recursos", "agregar_asignatura", "Add subject form"),
      img("portafolio_recursos", "asignaturas", "Subjects list"),
      img("portafolio_recursos", "carrera", "Degree view"),
      img("portafolio_recursos", "crear_usuario", "Create user form"),
      img("portafolio_recursos", "editar_usuario", "Edit user form"),
      img("portafolio_recursos", "facultades", "Faculties list"),
    ],
  },
  {
    slug: "metamusic",
    name: "MetaMusic",
    year: 2024,
    description:
      "A music review platform similar to Pitchfork, where users and staff members review albums and singles from different artists.",
    tags: ["C#", "Blazor", "ASP.NET Core", "EF Core"],
    repositoryUrl: "https://github.com/fkabreiddy/MetaMusic",
    images: [
      img("metamusic", "home", "MetaMusic home page"),
      img("metamusic", "album_info", "Album details"),
      img("metamusic", "create", "Create content menu"),
      img("metamusic", "creating_artist", "Creating an artist"),
      img("metamusic", "creating_review", "Writing a review"),
    ],
  },
];
