/** Guides, in English (the language the static pages are rendered in). */
export type GuideSection = {
  heading: string;
  body?: string[];
  steps?: string[];
  /** Shown below the steps. */
  after?: string[];
  links?: { href: string; label: string }[];
};
export type Guide = {
  slug: string;
  title: string;
  description: string;
  /** ISO dates. */
  published: string;
  updated: string;
  intro: string;
  sections: GuideSection[];
};

export const GUIDES: Guide[] = [
  {
    slug: "apply-to-companies-directly",
    title: "How to Apply to Companies Directly",
    description:
      "Find a company’s application email or career page, write a short message and follow up, without waiting for a job ad.",
    published: "2026-11-30",
    updated: "2026-11-30",
    intro:
      "You don’t need a job ad to apply. Many companies accept applications through a career page or a general inbox all year round. Here is a simple way to do it well.",
    sections: [
      {
        heading: "1. Pick companies that fit you",
        body: [
          "Start with a short list rather than a long one. In the company directory you can filter by city, work model, sector and application channel, so you only see companies you could realistically join.",
        ],
        links: [{ href: "/companies", label: "Browse companies" }],
      },
      {
        heading: "2. Choose the right channel",
        body: ["Each company page lists the channels we know about. Prefer them in this order:"],
        steps: [
          "Career page: use it if it has an opening that fits, because your application goes straight to the hiring process.",
          "Application email: use it for a general application, or when the career page has nothing for you.",
          "LinkedIn: use it to check open roles and what the company has been working on.",
        ],
      },
      {
        heading: "3. Write a short, specific message",
        steps: [
          "Put the role in the subject, for example “Frontend Developer application”.",
          "Say in one or two sentences why this company, with something concrete from its work.",
          "Name two or three things you have done that match what they need.",
          "Attach your CV as a PDF and add links to your work.",
        ],
        after: ["A message the reader can finish in under a minute is easier to answer than a long cover letter."],
      },
      {
        heading: "4. Follow up once",
        body: [
          "If you hear nothing after a week or two, send one short, polite reminder. Keep a note of when you applied, so you know when to follow up and when to move on.",
        ],
        links: [{ href: "/guides/track-job-applications", label: "How to track your job applications" }],
      },
      {
        heading: "Before you send",
        body: [
          "A listing doesn’t mean the company is hiring right now, and details can go out of date. Check the company’s own site first, and use Suggest on its page if something has changed.",
        ],
      },
    ],
  },
  {
    slug: "track-job-applications",
    title: "How to Track Your Job Applications",
    description:
      "Keep every application in one place: what you sent, where it stands and when to follow up. Includes importing an existing list.",
    published: "2026-11-30",
    updated: "2026-11-30",
    intro:
      "After ten applications it gets hard to remember who you wrote to and when. A small tracker solves that, whether you use a spreadsheet or the tracker on Resource Base.",
    sections: [
      {
        heading: "What to record",
        steps: [
          "The company and the role.",
          "The channel you used and the date.",
          "The current status.",
          "The next step, such as a follow-up date or an interview.",
          "Anything you want to remember: who replied, what they asked, what you sent.",
        ],
      },
      {
        heading: "Use a few clear statuses",
        body: [
          "The tracker on Resource Base uses saved, applied, interview, offer and rejected. A handful is enough: if a status doesn’t change what you do next, you don’t need it.",
        ],
      },
      {
        heading: "Set up the tracker",
        steps: [
          "Sign in and save companies from the directory.",
          "Change a company’s status as your application moves forward.",
          "Add a private note with dates and details.",
          "Open My Applications to search, sort and export the list.",
        ],
        after: ["Your tracker is visible only to you."],
        links: [{ href: "/companies", label: "Browse companies" }],
      },
      {
        heading: "Bring an existing list",
        body: [
          "If you already keep a list, you can import it as a CSV file from My Applications. The file is read in your browser, and only the companies that match the directory are saved with their status.",
        ],
      },
      {
        heading: "Review it weekly",
        body: [
          "Once a week, follow up on applications that went quiet, close the ones that ended and add a few new companies. A short, regular review works better than a long one you put off.",
        ],
      },
    ],
  },
  {
    slug: "learn-from-cv-examples",
    title: "How to Improve Your CV Using Real Examples",
    description:
      "What to look for in CVs from people in your field, how to adapt it to your own experience and what not to copy.",
    published: "2026-11-30",
    updated: "2026-11-30",
    intro:
      "Reading real CVs shows you how people in your field describe the same kind of work. Use them to see what is possible, then write your own.",
    sections: [
      {
        heading: "Find comparable CVs",
        body: [
          "Compare yourself with people close to your level. The CV directory can be filtered by field, seniority, language and technology. You need a free account to open a CV.",
        ],
        links: [{ href: "/cvs", label: "Browse CVs" }],
      },
      {
        heading: "What to look for",
        steps: [
          "Order: what comes first, and how quickly you can tell what the person does.",
          "Wording: how they describe a project’s purpose, their part in it and the result.",
          "Length: what they left out.",
          "Layout: whether you can scan it without effort.",
        ],
      },
      {
        heading: "Apply it to your own",
        steps: [
          "Open with the role you want and the skills that matter for it.",
          "For each job or project, say what you did and what changed because of it.",
          "List the technologies where you used them, not only in a long list.",
          "Keep the layout simple and export it as a PDF with selectable text.",
          "Ask someone to read it for half a minute and tell you what they remember.",
        ],
      },
      {
        heading: "What not to do",
        body: [
          "Don’t copy sentences or claim experience you don’t have. CVs on Resource Base are shared by their owners as examples and aren’t verified by the site.",
        ],
      },
      {
        heading: "Share yours safely",
        body: [
          "Before you share a CV anywhere, remove details you don’t want others to see, such as your home address or phone number. On Resource Base it is reviewed before it is listed, only signed-in users can open it, and you can remove it whenever you want.",
        ],
      },
    ],
  },
  {
    slug: "find-free-developer-resources",
    title: "How to Find Good Free Developer Resources",
    description:
      "Narrow a long list of developer and design tools to the few worth your time, and judge quickly whether one is right for you.",
    published: "2026-11-30",
    updated: "2026-11-30",
    intro:
      "There is no shortage of free tools and courses; the hard part is choosing. These steps help you get to a short list quickly.",
    sections: [
      {
        heading: "Start from the problem",
        body: [
          "Decide what you need before you search: learn a topic, look something up, or get a job done. Each points to a different category, such as courses, documentation or tools.",
        ],
        links: [{ href: "/categories", label: "Browse categories" }],
      },
      {
        heading: "Filter, then sort",
        steps: [
          "Open Resources and choose a category.",
          "Set pricing to free and add the tags you care about.",
          "Sort by popularity or favorites to see what others use.",
          "Press Ctrl+K or ⌘K to search everything at once.",
        ],
        links: [{ href: "/resources", label: "Browse resources" }],
      },
      {
        heading: "Check it in two minutes",
        steps: [
          "Is it maintained? Look for a recent update or release.",
          "What does free mean? Check for limits, trials and required sign-ups.",
          "Can you use it at work? Read the license.",
          "Is there documentation good enough to start on your own?",
        ],
      },
      {
        heading: "Keep the good ones",
        body: [
          "Save what you use to your favorites so you can find it again. If something is missing from the directory, suggest it.",
        ],
        links: [{ href: "/guides/suggest-a-resource-or-company", label: "How to suggest a resource or company" }],
      },
    ],
  },
  {
    slug: "suggest-a-resource-or-company",
    title: "How to Suggest a Resource or Company",
    description:
      "How to add something to Resource Base, what helps a suggestion get approved and how to follow its review.",
    published: "2026-11-30",
    updated: "2026-11-30",
    intro:
      "Resource Base grows through suggestions from its users. Sending one takes a couple of minutes.",
    sections: [
      {
        heading: "Before you start",
        steps: [
          "Create a free account with Google, GitHub, GitLab or your email address.",
          "If you signed up with an email address, verify it: sending suggestions needs a verified address.",
          "Search the directory to make sure it isn’t listed yet.",
        ],
      },
      {
        heading: "Suggest a resource",
        steps: [
          "Open the resource form and enter the name and URL.",
          "Choose the category that fits best, and add pricing and tags if you know them.",
          "Add a note about what makes it useful. It is shown publicly with your username.",
        ],
        links: [{ href: "/submit/resource", label: "Suggest a resource" }],
      },
      {
        heading: "Suggest a company",
        steps: [
          "Open the company form and enter how to apply: a career page, LinkedIn or a general application email.",
          "Use only general inboxes such as hr@ or careers@, never an employee’s personal address.",
        ],
        links: [{ href: "/submit/company", label: "Suggest a company" }],
      },
      {
        heading: "Suggest a fix",
        body: [
          "To change something that is already listed, use the suggest button on its page. You can correct its details or report that it is gone.",
        ],
      },
      {
        heading: "Follow the review",
        body: [
          "Every suggestion is reviewed by a person. My Submissions shows where yours stands, and you are notified when it is approved or needs changes. A rejected suggestion can be edited and sent again.",
        ],
      },
    ],
  },
];

export const findGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);
