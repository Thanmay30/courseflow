# Accessibility

CourseFlow was built with accessibility as a first-class requirement, not a finishing pass. This document records the decisions that were made and what was checked.

## Decisions

### Skip link

A visible-on-focus "Skip to main content" link is the first focusable element on every page. Keyboard users press Tab once after page load and can jump straight past the navigation. Implementation: `src/components/navigation/SkipLink.tsx`. The link points to `#main-content`, which every page sets on its top-level `<main>` element.

### Semantic HTML

Every page uses real landmarks rather than generic `<div>`s:

- `<header>` for the site header
- `<nav aria-label="Primary">` for the main nav
- `<main id="main-content">` as the skip-link target
- `<footer>` for the site footer
- `<section aria-labelledby="…">` for major page sections
- `<article>` for module content and feature cards
- `<aside aria-label="Course navigation">` for the course sidebar

Headings follow a single logical order: one `<h1>` per page (in the page header), followed by `<h2>` for sections, `<h3>` for subsections. Headings are never used for purely visual sizing — that's what CSS is for.

### Form labels

Every form input is associated with a real `<label>` via `htmlFor`/`id`. Placeholders are decorative only and never replace a label. The shared `TextInput` component generates a stable id via `useId()` and wires up:

- The `<label htmlFor>` to the input
- A help-text element via `aria-describedby`
- An error message via `aria-describedby` and `aria-invalid`
- `role="alert"` on the error element so screen readers announce it

### Buttons vs. links

The rule used throughout: **`<button>` for actions, `<a>`/`<Link>` for navigation.** No clickable `<div>`s. Login uses `<button type="button">`. The "Mark as complete" toggle uses `<button>` with `aria-pressed` to communicate state. The course sidebar uses `<a>` (rendered by `<NavLink>`) because clicking changes the URL.

### Visible focus

A global `:focus-visible` rule provides a 3px solid outline in the focus colour (`--color-focus`, a saturated blue), with 2px offset and a small border-radius. This is intentionally unmissable — it overrides the default browser outline so it's consistent across browsers, but does not disable focus rings entirely (which would be a serious a11y regression).

### Loading and error announcements

- Loading states use `role="status"` + `aria-live="polite"`. Screen readers announce the loading transition without interrupting the user.
- Error states use `role="alert"`. Screen readers announce errors immediately.
- The course progress bar uses `role="progressbar"` with `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, and `aria-label` so its value is exposed to assistive tech.

### Status without colour alone

Assignment status pills use a label (`Not started`, `In progress`, `Submitted`) alongside colour. The status is in text, not just hue, so users who can't distinguish the colours still get the information.

### Keyboard navigation

Every interactive element is reachable by Tab in a logical reading order. The course sidebar can be tabbed through and items activated with Enter. Forms can be filled and submitted entirely with the keyboard. The "Mark as complete" toggle is a real `<button>` and so works with Space/Enter as expected.

### Color contrast

The palette was chosen so all body text against background hits WCAG AA (4.5:1). Specifically:

- `--color-ink` (`#14151a`) on `--color-bg` (`#f7f5f0`) → ~16:1
- `--color-ink-soft` (`#3a3d47`) on `--color-bg` → ~10:1
- `--color-muted` (`#6b6f7a`) is only used for non-essential metadata, and against `--color-bg` reaches ~5:1

Status pills use foreground colours that meet contrast against their soft background variants.

### Descriptive link text

Card links use `aria-label` to give a complete sentence ("Open COSC 121: Computer Programming II") rather than relying on visual context. Footer links to GitHub include the destination in the link text.

### Accessibility preferences

The Profile page exposes two user preferences:

- **Larger text** — bumps the base font size, applied via inline style on `<body>`.
- **Reduce motion** — stored as a preference. (In the current build it's a stored flag; wiring it into the CSS to suppress transitions is one of the listed future improvements.)

## What was checked

- Tab through the full app from the landing page to the module viewer without a mouse — all routes reachable, focus order matches visual order.
- Skip link visible on first Tab on every page.
- Form errors announced with `role="alert"`.
- All controls operable with Enter/Space.
- Headings in logical order (one `<h1>` per page, no skipped levels).
- Color contrast spot-checked with browser dev tools.

## Future accessibility improvements

- Run `axe-core` automated audits in CI.
- Wire the "reduce motion" preference into CSS variables to actually suppress transitions, and respect `prefers-reduced-motion` from the OS.
- Add a high-contrast theme toggle.
- Add automated tests for keyboard navigation flows.
- Test with VoiceOver and NVDA end-to-end (manual screen-reader passes were spot-checks only, not full audits).
