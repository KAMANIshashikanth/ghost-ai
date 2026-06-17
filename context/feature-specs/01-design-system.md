Read `Agents.md` before starting.

were adding the design syatem adn ui primitive components.

install and congigure `shadcn/ui`.

add these shadcn components:
-button
-card
-dialog
-input
-tabs
-textarea
-scrollarea

do not modify tthe generated `components/ui/*` files after installation.
also install lucide-react.

create `lib/utilits.ts`  with a reusable `cn()` helper for merging tailwind classes

ensure all components match the existing dark theme in 'globals.css`

### Check when done
- all components import without errors
-`cn()` works properly
- no default light styling appears