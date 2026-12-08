---
version: 1
slug: "public-index-html"
primary_target: "public/index.html"
related_targets: ["public/styles.css"]
---

Scope: the whole authenticated app shell and every page (public/index.html, public/styles.css, public/app.js markup). Mode: Operate.
Audience: one Romanian family; quick phone visits (add an expense, mark a bill paid, see what is due) and longer desktop reviews.
Constraints: Romanian copy, every feature and label unchanged; no horizontal overflow at 390px and 1366px; light and dark themes.

## Direction contract

THESIS: The household's money kept the way Romanian families kept it for decades, in a squared school notebook with a blue ballpoint, a red margin and a yellow highlighter. It refuses the category's white-card fintech dashboard with a single green accent.
OWN-WORLD: Light: cool white paper with a faint 5 mm blue square grid on the page ground, sheets (cards) plain paper, ink-blue (#1d3fa0 family) as the committed colour of the sidebar cover, primary buttons, links and selection; graphite for secondary text; red pen (#c4271c) for overdue; highlighter yellow (#ffe45c band) for due soon. Dark: blackboard, deep green-black ground, chalk-white text, chalk-blue accent. One family, Public Sans, tabular figures everywhere numbers live.
STORY: The visitor opens the app, sees red-pen and highlighter marks on what is overdue or due soon before anything else, acts on one, and leaves.
FIRST VIEWPORT: Desktop: ink-blue cover rail on the left with the grouped menu; page title in ink on gridded paper; the "Urmează" ribbon of deadlines directly under the header, each countdown marked in red pen or highlighter. Phone: ink-blue top bar, title, the ribbon, bottom tab bar with ink-blue active tab and the + button in ink.
FORM: Squared-notebook world, candidate 4 of 7 on my ordered list; seed:4ae107b9fee6d9d2 (degraded roll, no challengers).
SIGNATURE: Status set as pen marks: overdue countdowns written in red pen with a hand-drawn SVG underline (--pen-underline), the same marks on every deadline badge, due-soon countdowns under a skewed highlighter band; the red double margin rule runs down the page's left gutter on desktop and phone.
MOTION: 160 ms ease-out state changes only; the highlighter band is painted, not animated (the ribbon re-renders, so a sweep restarted mid-way); the existing reveal-on-entry carries the motion, reduced-motion respected.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
