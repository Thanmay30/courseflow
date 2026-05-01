/**
 * Visible-on-focus skip link. Keyboard users press Tab once after page
 * load and can jump straight to the main content, bypassing the nav.
 */
export function SkipLink() {
  return (
    <a className="skip-link" href="#main-content">
      Skip to main content
    </a>
  );
}
