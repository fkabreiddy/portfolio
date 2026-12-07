import { FileDown } from "lucide-react";

import { siteConfig } from "@/config/site";

export function ResumeDownload() {
  return (
    <div
      aria-label="Download resume"
      className="mt-3 flex flex-wrap items-center justify-center gap-3"
      role="group"
    >
      <span className="text-neutral-400">Download my CV:</span>
      {siteConfig.resume.map(({ lang, label, href }) => (
        <a
          key={lang}
          download
          className="inline-flex items-center gap-1.5 border border-neutral-700 px-3 py-1 text-sm transition-colors hover:border-neutral-400 hover:bg-neutral-900"
          href={href}
          hrefLang={lang}
          type="application/pdf"
        >
          <FileDown aria-hidden="true" size={14} />
          {label}
        </a>
      ))}
    </div>
  );
}
