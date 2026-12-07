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
  images: readonly ProjectImage[];
}
