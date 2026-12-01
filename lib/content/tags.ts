/** Tags with fewer resources than this aren't indexed or listed in the sitemap. */
export const MIN_INDEXED_TAG = 5;

/** Intro texts of tag pages, by slug, in English. */
const INTROS: Record<string, string> = {
  bootstrap: "Templates, components and references for building interfaces with Bootstrap.",
  css: "Courses, references and tools for learning CSS and styling web pages.",
  javascript: "Courses, documentation, libraries and practice projects for learning and using JavaScript.",
  react: "Courses, component libraries and references for building interfaces with React.",
  tailwind: "Courses, cheat sheets, components and templates for working with Tailwind CSS.",
  vue: "Courses, component libraries and references for building interfaces with Vue.",
};

export const tagIntro = (slug: string, title: string) =>
  INTROS[slug] ?? `Resources tagged ${title} in the directory.`;
