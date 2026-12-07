import { StrictMode } from "react";
import { renderToString } from "react-dom/server";

import { App } from "@/app/App";

/** Used at build time to prerender the page into static HTML for crawlers. */
export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
