/** Release notes, in English. Newest first. */
export type ChangelogEntry = {
  /** ISO date. */
  date: string;
  title: string;
  items: string[];
};

export const CHANGELOG: ChangelogEntry[] = [
  {
    date: "2026-11-30",
    title: "Guides, FAQ, About and a new footer",
    items: [
      "New pages: Guides, FAQ, About and this changelog.",
      "Category pages open with a short introduction.",
      "A redesigned footer with the author, community and support links in a strip of their own.",
      "Each main section has its own share image.",
      "Security updates across the site’s dependencies.",
    ],
  },
  {
    date: "2026-11-04",
    title: "Community links",
    items: [
      "Links to the PSIBS! Discord community and Buy Me a Coffee in the footer.",
      "Approval emails point to the Contributions page and the Discord community.",
    ],
  },
  {
    date: "2026-10-19",
    title: "Contributions page and approval emails",
    items: [
      "A Contributions page lists everyone who has helped.",
      "Contributors get an email when their new resource or company is approved.",
      "The contributor’s note is shown on new resources and companies.",
      "Connecting Google, GitHub or GitLab verifies your email address.",
    ],
  },
  {
    date: "2026-10-18",
    title: "Faster pages and easier sign-up",
    items: [
      "New accounts can sign in before verifying their email; contributing unlocks after verification.",
      "Rejected suggestions can be edited and sent again from My Submissions.",
      "Lists are rendered on the server, and languages load only when needed.",
    ],
  },
  {
    date: "2026-10-17",
    title: "CV directory",
    items: [
      "Share your CV, browse others by field, seniority, language and technology, and like the ones you want to find again.",
      "Suggest edits to companies, and withdraw suggestions that are still pending.",
      "Profiles at /@username, with a photo and your own choice of links.",
    ],
  },
  {
    date: "2026-10-10",
    title: "Company directory and application tracker",
    items: [
      "Companies with their application emails, career pages and LinkedIn.",
      "Track applications with a status and private notes, or import them from a CSV file.",
      "Suggest companies that are missing.",
      "A home page that introduces each directory.",
    ],
  },
  {
    date: "2026-06-13",
    title: "Accounts and protection",
    items: [
      "Sign in with Google, GitHub, GitLab or email, and connect several of them to one account.",
      "Bot protection and rate limits on sign-in and email forms.",
    ],
  },
  {
    date: "2026-06-10",
    title: "Resource pages, suggestions and your data",
    items: [
      "Every resource has its own page to share, with related resources.",
      "Suggest better categories, tags or descriptions for any resource.",
      "Export your data or delete your account.",
      "Privacy policy and terms of service.",
    ],
  },
  {
    date: "2026-06-07",
    title: "A new Resource Base",
    items: [
      "The directory is rebuilt with search, categories, tags, favorites and submissions.",
      "A daily check looks for broken links.",
    ],
  },
];
