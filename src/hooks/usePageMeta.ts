import { useEffect } from "react";

/**
 * Sets the per-page document title and meta description.
 * Usage: usePageMeta("Our Team", "Meet the volunteers who guide GNVBNG.");
 */
export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title;
    if (description) {
      let el = document.querySelector<HTMLMetaElement>(
        'meta[name="description"]',
      );
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("name", "description");
        document.head.appendChild(el);
      }
      el.setAttribute("content", description);
    }
  }, [title, description]);
}
