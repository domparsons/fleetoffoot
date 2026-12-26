import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { canonicalUrl, notFoundPage, pages } from "./data/seo.js";

// The first page load already has the right tags from pre-rendering. This keeps
// the title, description and canonical correct when navigating client-side.
export default function useSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    const page = pages[path];

    document.title = (page ?? notFoundPage).title;
    if (!page) return;

    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", page.description);
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", canonicalUrl(path));
    // Present only if the visitor landed on the 404 page first.
    document.querySelector('meta[name="robots"]')?.remove();
  }, [pathname]);
}
