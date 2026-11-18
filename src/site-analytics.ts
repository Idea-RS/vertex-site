/**
 * Analytics for every page but home (those pages are plain HTML in public/; home reports through its iframe and
 * src/Analytics.tsx). public/site/site.js imports this, built to /assets/site-analytics.js, on tryvertex.tech only.
 * Same rules as home (src/posthog.ts): anonymous page views, no cookie or storage, and clicks on the main buttons,
 * named by their data-cta attribute and only if the name is on the allowlist.
 */
import posthog from "posthog-js";
import { CTAS, init, type Cta } from "./posthog";

if (init()) {
  document.addEventListener(
    "click",
    (e) => {
      const el = e.target instanceof Element ? e.target.closest("[data-cta]") : null;
      const cta = el?.getAttribute("data-cta");
      if (cta && (CTAS as readonly string[]).includes(cta)) posthog.capture("cta_clicked", { cta: cta as Cta });
    },
    true,
  );
}
