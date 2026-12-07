/**
 * Single source of truth for personal data and SEO metadata.
 * Keep it in sync with the static tags in index.html, public/sitemap.xml
 * and public/site.webmanifest.
 */
export const siteConfig = {
  url: "https://fka-breiddy.vercel.app",
  name: "Breiddy García",
  fullName: "Breiddy Cruz García",
  jobTitle: "Full Stack .NET Developer",
  location: "Dominican Republic",
  birthDate: "2004-02-05",
  currentRole: {
    title: "Software Developer",
    company: "UTECO",
    summary:
      "building a university ERP from scratch with Blazor WebAssembly, ASP.NET Core and EF Core",
  },
  links: {
    github: "https://github.com/fkabreiddy",
    instagram: "https://www.instagram.com/fka.breiddy/",
    email: "srbreiddy@gmail.com",
  },
  resume: [
    { lang: "en", label: "English", href: "/cv/Breiddy_Cruz_Garcia_CV_EN.pdf" },
    { lang: "es", label: "Español", href: "/cv/Breiddy_Cruz_Garcia_CV_ES.pdf" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
