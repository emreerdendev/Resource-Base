import type { FaqDoc } from "../types";

export const faqEn: FaqDoc = {
  title: "Frequently Asked Questions",
  intro: "Short answers about the directory, contributing and your account.",
  sections: [
    {
      id: "general",
      title: "General",
      items: [
        {
          q: "What is Resource Base?",
          a: "Resource Base is a free directory with three parts: Resources for development, design and more; Companies with how to apply to each one; and CVs shared by the community.",
        },
        {
          q: "Is Resource Base free?",
          a: "Yes. Browsing, searching and contributing are free, and there is no paid plan.",
        },
        {
          q: "Do I need an account?",
          a: "Not for browsing resources and companies. You need a free account to open CVs, save favorites, track your applications and send suggestions.",
        },
        {
          q: "Which languages is the site available in?",
          a: "The interface is available in English, Turkish, German, French and Spanish. Resource descriptions are mostly in English.",
        },
        {
          q: "Who maintains it?",
          a: "Emre Erden built Resource Base and reviews contributions. The source code is public on GitHub.",
        },
      ],
    },
    {
      id: "resources",
      title: "Resources",
      items: [
        {
          q: "How are resources selected?",
          a: "They are collected by hand and suggested by the community. Every suggestion is reviewed before it is published.",
        },
        {
          q: "Are all the resources free?",
          a: "No. Each resource can be marked by pricing, and you can filter the list to see only the free ones.",
        },
        {
          q: "How are broken links handled?",
          a: "An automatic check visits the links every day. A link is marked as broken only after two failed checks in a row, so a short outage doesn’t flag it.",
        },
      ],
    },
    {
      id: "companies",
      title: "Companies and applications",
      items: [
        {
          q: "Where do the company details come from?",
          a: "From public sources: application emails, career pages and LinkedIn. A listing doesn’t mean the company is hiring right now or is affiliated with Resource Base.",
        },
        {
          q: "Can a company be corrected or removed?",
          a: "Yes. Use Suggest on the company’s page, or email emreerden@pm.me to ask for a correction or removal.",
        },
        {
          q: "Who can see my application tracker?",
          a: "Only you. The companies you save, their status and your notes are private.",
        },
      ],
    },
    {
      id: "cvs",
      title: "CVs",
      items: [
        {
          q: "Who can open a shared CV?",
          a: "Only signed-in users can open a CV. Everyone can see the list with the role, field and technologies.",
        },
        {
          q: "How do I share my CV?",
          a: "Upload a PDF of up to 2 MB in your profile settings. It is reviewed before it is listed, and you can remove it at any time.",
        },
      ],
    },
    {
      id: "contributing",
      title: "Contributing",
      items: [
        {
          q: "How do I suggest a resource or a company?",
          a: "Sign in, open the submit form and send the details. An editor reviews it, and you are notified when it is approved or needs changes.",
        },
        {
          q: "Can I fix something that is wrong?",
          a: "Yes. Every resource and company page has a suggest button for changing its details or reporting that it is gone.",
        },
        {
          q: "Will I get credit for my contributions?",
          a: "Yes. Approved resources and companies show your username, and the Contributions page lists everyone who has helped.",
        },
      ],
    },
    {
      id: "privacy",
      title: "Account and privacy",
      items: [
        {
          q: "How can I sign in?",
          a: "With Google, GitHub, GitLab, or an email address and password.",
        },
        {
          q: "Can I export or delete my data?",
          a: "Yes. You can export your data as JSON or permanently delete your account from your profile settings.",
        },
        {
          q: "Does the site use cookies?",
          a: "Essential cookies keep you signed in. Google Analytics stores cookies only if you accept them in the cookie banner.",
        },
      ],
    },
  ],
};
