export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  /** Stable id, also used as the DOM id of the card. */
  slug: string;
  name: string;
  year: number;
  description: string;
  tags: readonly string[];
  repositoryUrl?: string;
  /** Public link to the published app or live site (e.g. a store listing). */
  liveUrl?: string;
  /** Label for the live link. Defaults to "Live site". */
  liveLabel?: string;
  images: readonly ProjectImage[];
}
