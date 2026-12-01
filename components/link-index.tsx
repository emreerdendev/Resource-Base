import type { ReactNode } from "react";

/**
 * A collapsed, plain A–Z list of links. The card lists are paginated in the
 * browser, so this is what connects every detail page with a real link. Plain
 * anchors on purpose: hundreds of links that prefetch would be costly.
 */
export function LinkIndex({
  label,
  basePath,
  items,
}: {
  label: ReactNode;
  basePath: "/company" | "/resource";
  items: { slug: string; name: string }[];
}) {
  // Not localeCompare: its order can differ between server and browser.
  const sorted = [...items].sort((a, b) => {
    const [x, y] = [a.name.toLowerCase(), b.name.toLowerCase()];
    return x < y ? -1 : x > y ? 1 : 0;
  });
  return (
    <details className="mt-10 rounded-xl border border-border bg-card">
      <summary className="cursor-pointer px-4 py-3 text-sm font-medium">{label}</summary>
      <ul className="columns-1 gap-6 px-4 pb-4 text-sm sm:columns-2 lg:columns-3">
        {sorted.map(({ slug, name }) => (
          <li key={slug} className="break-inside-avoid">
            <a href={`${basePath}/${slug}`} className="block truncate py-1 text-muted-foreground hover:text-foreground">
              {name}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
