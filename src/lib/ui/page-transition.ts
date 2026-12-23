// Fast, beautiful page transitions (220–320ms, Android-app feel) built on
// the native View Transitions API — no animation library needed. Used for
// section navigation, the RTL<->LTR language flip, theme switching, and
// SvelteKit route changes (onNavigate in +layout.svelte). The matching
// keyframes live in src/app.css (::view-transition-* rules).
//
// Fallbacks, in order: prefers-reduced-motion or a hidden tab -> apply the
// update instantly; no startViewTransition (older Safari/Firefox) -> apply
// instantly and let callers add the .section-enter CSS fallback if wanted.

export type PageTransitionType = "section" | "locale" | "theme" | "route";

type StartViewTransition = (
  options: StartViewTransitionOptions | (() => Promise<void> | void),
) => ViewTransition;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Run `update` (the DOM/state change) inside a view transition when the
 * browser supports it and motion is welcome. Resolves true when a view
 * transition actually ran, false when the update was applied instantly.
 * Never rejects because of the transition itself: a skipped/aborted
 * transition still applies the update exactly once.
 */
export async function withPageTransition(
  type: PageTransitionType,
  update: () => Promise<void> | void,
): Promise<boolean> {
  const doc = typeof document !== "undefined" ? document : undefined;
  const start = doc?.startViewTransition?.bind(doc) as StartViewTransition | undefined;

  if (!doc || !start || doc.hidden || prefersReducedMotion()) {
    await update();
    return false;
  }

  let applied = false;
  const applyOnce = async () => {
    if (applied) return;
    applied = true;
    await update();
  };

  try {
    // Typed transitions let app.css pick per-kind keyframes
    // (:active-view-transition-type(theme) = pure crossfade, etc.).
    // Engines without the options-object form throw -> retry plain.
    let transition: ViewTransition;
    try {
      transition = start({ update: applyOnce, types: [type] });
    } catch {
      transition = start(applyOnce);
    }
    await transition.updateCallbackDone.catch(() => undefined);
    await applyOnce(); // safety: update must land even if the callback was skipped
    // Let the animation finish before reporting, but never hang on it.
    await Promise.race([
      transition.finished.catch(() => undefined),
      new Promise((resolve) => setTimeout(resolve, 450)),
    ]);
    return true;
  } catch {
    await applyOnce();
    return false;
  }
}
