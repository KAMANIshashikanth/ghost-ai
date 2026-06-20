we need the base chrome components that frame evry ediot screen - the top navbar and the left sidebar shell. these will be reused and extended in every chapter that follows.

### Editor Navbar

create `components/editor/editor-navbar.tsx`.

requirements:

-fixedheight top navbar
-left,center and right sections
-left sectioin contains sidebar toggle button
-use `PanelLeftOpen` / `PanelLeftClose` icons based on sidebar state
-right section stays empty for now
-dark background with subtle bottom border


### Project Sidebar 

create `components/editor/project-sidebar.tsx`

Requirements:

-sidebar should float above the editor caanvas
-opening it should not push the page content
-slides in from the left
-accepts `isOpen` and `isClose` props
- header with `Projects` title + close button
-shadcn `Tabs`:
 - My Porjects
 - Shared
-both tabs show empty placeholder state
-full-width `New Project` button at teh bottom with `Pluse` icon

### Dialog Pattern

use the existing color tokens from `globals.css` for dialog styling.

support:

-title
-description
-footer actions

do not build actual dialogs yet

### Check when done

-new components compile without TypeScript errors.
- no lint errors
-dialog pattern is ready for future use