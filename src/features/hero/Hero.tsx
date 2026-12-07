import { ContactLinks } from "./ContactLinks";
import { ResumeDownload } from "./ResumeDownload";

import { siteConfig } from "@/config/site";
import { getAge } from "@/lib/date";

export function Hero() {
  const { name, jobTitle, location, birthDate, currentRole } = siteConfig;

  return (
    <header className="flex flex-col items-center gap-1 text-center">
      <p>Hello</p>
      <p>what&apos;s your name? mine is</p>
      <h1 className="hero-title text-2xl font-semibold">{name}</h1>
      <p className="text-neutral-300">{jobTitle}</p>
      <p>
        I&apos;m {/* The age can differ between build time and visit time. */}
        <span suppressHydrationWarning>{getAge(birthDate)}</span> y/o, a
        software developer from {location}.
      </p>
      <p className="max-w-xl text-neutral-400">
        Currently {currentRole.title.toLowerCase()} at {currentRole.company},{" "}
        {currentRole.summary}.
      </p>
      <ContactLinks />
      <ResumeDownload />
    </header>
  );
}
