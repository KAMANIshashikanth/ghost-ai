# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase

- Landing page redesign — full split-layout landing + auth screen with GhostArc branding

## Current Goal

- Pixel-perfect recreation of the split-layout landing page with branding left panel and Clerk auth card right panel

## Completed

- Design system setup: shadcn/ui initialized with Tailwind v4, lucide-react installed, `lib/utils.ts` with `cn()` helper created, components added: button, card, dialog, input, tabs, textarea, scroll-area
- Editor navbar: fixed-height top bar with left/center/right sections, `PanelLeftOpen`/`PanelLeftClose` toggle icon, dark background with subtle bottom border
- Project sidebar: floats above canvas, slides from left via `isOpen` prop, header with close button, shadcn Tabs ("My Projects" / "Shared") with empty placeholders, full-width "New Project" button with `Plus` icon
- Editor chrome components wired into app homepage
- Clerk auth integration:
  - `@clerk/ui` installed
  - `proxy.ts` at project root using `clerkMiddleware` with public route matcher for `/sign-in` and `/sign-up`
  - `ClerkProvider` wraps root layout with Clerk's `dark` theme and CSS variable overrides
  - Sign-in and sign-up pages with split layout (branding left, form right)
  - `UserButton` added to editor navbar right section
  - Clerk env vars (`NEXT_PUBLIC_CLERK_SIGN_IN_URL`, `NEXT_PUBLIC_CLERK_SIGN_UP_URL`) configured
  - Editor content moved to `app/editor/page.tsx`
- Landing page redesign:
  - Full viewport two-column split layout (47% left / 53% right)
  - Left panel (#0a0a0a): logo row, hero headline, subtext, feature list (3 items with icons), copyright footer
  - Right panel (#111111): centered Clerk `<SignIn />` card in #1c1c1c with teal accent (#00D4D4)
  - Inter font via next/font/google replacing Geist
  - Responsive: stacks vertically on mobile
  - Root page (`/`) shows landing for unauthenticated, redirects to `/editor` for authenticated

## In Progress

- (none)

## Next Up

- Dialog pattern (title, description, footer actions) ready for future use

## Open Questions

- Add unresolved product or implementation questions here.

## Architecture Decisions

- Add decisions that affect the system design or data model.

## Session Notes

- Add context needed to resume work in the next session.
