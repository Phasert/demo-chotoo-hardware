import { Wordmark } from "./Wordmark";

/**
 * Short logo intro (0.9 s, CSS only) on the first page view of a browser session.
 * The inline script in layout.tsx marks later views so it is skipped; it never
 * blocks clicks and is off for reduced motion.
 */
export function LogoIntro() {
  return (
    <div aria-hidden="true" className="intro">
      <div className="scale-150">
        <Wordmark />
      </div>
    </div>
  );
}
