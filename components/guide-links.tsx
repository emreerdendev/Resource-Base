import { BookOpen } from "lucide-react";
import { NavLink as Link } from "@/components/nav-link";
import { findGuide } from "@/lib/content/guides";

/** Small links from a section's intro to the guides about it (in English). */
export function GuideLinks({ slugs }: { slugs: string[] }) {
  return (
    <p lang="en" className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm">
      {slugs.map((slug) => {
        const guide = findGuide(slug);
        return (
          guide && (
            <Link
              key={slug}
              href={`/guides/${slug}`}
              className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
            >
              <BookOpen className="size-3.5 shrink-0" aria-hidden="true" />
              {guide.title}
            </Link>
          )
        );
      })}
    </p>
  );
}
