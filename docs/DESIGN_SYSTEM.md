# Technical Editorial — approved baseline v1.0

## Current portfolio

The machine figure uses a compact 2D/3D switch. Both views preserve the selected topic and highlight the same components. Safety reveals tinted glazing. Reject Handling highlights station 09 and the bin. The drawings are conceptual and use no external rendering library.
The sticky header shows reading progress along its top edge. The lifecycle uses four columns below 640 px and eight columns at larger widths. The hero and social card share their headline and use the same source portrait.

The public portfolio uses the Swiss Precision theme, locally served IBM Plex Sans, cobalt accents, and light and dark surfaces. Lifecycle controls stay pinned within their section. The active navigation item and theme switch communicate their state visually and through accessible attributes.


PP-003A/B: Swiss editorial discipline + technical modernism. Personal rather than corporate identity.
Primary full-name wordmark; secondary geometric YM monogram (implementation to be reviewed). Dark navy hero/footer and selective technical sections; archival ivory editorial reading surfaces. Original technical line illustrations, no stock industrial assets.

| Token | Hex | Use |
|---|---|---|
| Midnight Navy | #101E2A | Hero/footer |
| Archival Ivory | #F6F5F0 | Reading canvas |
| Graphite | #23313A | Text |
| Engineering Teal | #347D73 | Graphic accents |
| Deep Teal | #286B62 | Functional text/links |
| Muted Jade | #83BAB3 | Dark surfaces |
| Structural Grey | #CDD2CC | Decorative grid/borders |
| Slate | #52636A | Secondary text |

Manrope headings, Inter body, IBM Plex Mono metadata; local hosting subject to license and asset review. 12/8/4-column grid; 1280px content max; 20px mobile and 32px tablet margins; 4px spacing scale; 65–75 characters reading width. Hero 64–72px desktop and 36–44px mobile; body 16–18px. Verify contrast in implementation, never rely on color alone. 44px touch targets, 150–250ms restrained motion and reduced-motion support. Mostly square or subtly rounded components.

Homepage sequence: hero, profile/credentials, selected work, expertise, lab, research, contact. Case study dark hero, disclosure caption, metadata, eight editorial sections, desktop sticky TOC and mobile expandable TOC. Reusable cards, citations, figures, tables, equations, navigation and footer; accessible error states. Lab workspace: clear inputs, outputs, formulas, assumptions, units, reference material and limitations; visibly label simulated information.

Targets: WCAG 2.2 AA; review 320/390/768/1024/1440px; LCP <=2.5s, CLS <=0.1, INP <=200ms (real-user metrics when available). Targets are not measured results.

## Implementation — PP-004B
Use Fontsource packages bundled as local assets by Astro/Vite; Manrope Variable and Inter Variable for display/body and IBM Plex Mono 400 for metadata. The package lock records exact versions and SIL OFL-1.1 license metadata; build copies each package's OFL notice to dist/licenses. No runtime external font service. Central tokens and responsive utilities live in src/styles/global.css. Browser screenshot artifacts are development specimens, not approved publication content.
## One-page résumé — PP-008
Homepage sequence: dark hero with title line, headline, introduction, actions and an at-a-glance list; six-phase delivery accordion; dark practice band; experience list; grouped skill chips; education, certifications, publications and patent; dark contact band; minimal footer. Palette, type, grid, 44 px targets and contrast rules unchanged. Motion: 150–250 ms press and hover feedback, a 300 ms phase-open height transition and a scroll-driven fade-in, all disabled under reduced motion and invisible to print.
## Cleanroom — PP-009 (supersedes the Technical Editorial palette and fonts above)
Owner-selected 2026-11-27 (PP-009-DESIGN-001). Calm, bright and precise, like a cleanroom: white ground, mist panels, ink text and a single cobalt accent.

| Token | Hex | Use |
|---|---|---|
| White | #FFFFFF | Page ground |
| Mist | #EEF2F5 | Panels, chips, glance box |
| Ink | #15191E | Headings and text |
| Body | #2B323A | Long text |
| Steel | #55606B | Secondary text |
| Outline | #7D8995 | Secondary button and menu edges (3:1) |
| Line | #E3E8EC | Dividers |
| Cobalt | #2342B0 | Primary action, open phase, labels |
| Cobalt deep | #16297A | Hover |
| Cobalt tint | #E8ECFB | Open phase panel, completed phases |

Type: Instrument Sans Variable (weight and width axes), self-hosted through Fontsource; headings 600 at 92 % width with tight tracking; body 16–17 px, line height 1.6. Shapes: pill buttons and chips, 22 px panels, 14 px inner panels, no shadows except the mobile menu. The delivery phases are a numbered stepper: earlier phases turn cobalt tint with a cobalt line, the open phase is solid cobalt. Numbers are used only because the phases are a sequence. Interactive motion respects reduced motion. Contrast is checked by `npm run test:design`.

## Diagrams — PP-013
Leadership (PP-028): the section reuses the practice cards (white, #D5DCE3 border, cobalt-tint icon tile with an original line icon, 22 px heading, here as h3 under the section h2): How I Run Projects is a checklist in ruled rows; How I Lead has an introduction, a three-step decision ladder with 28 px cobalt-outlined numbers, bold step titles and body text, and the aim set in ink above a hairline. Navigation (PP-028): seven sections; the desktop menu bar starts at 1024 px and its labels never wrap; below 1024 px the menu button and section bar are used. Cards (PP-026): white cards with the #D5DCE3 border and panel radius. Lifecycle cards carry original phase icons (24 px grid, 1.6 px stroke) in steel; the open phase has a cobalt outline, icon and cobalt-deep title. Working Standards is a checklist with cobalt ticks in ruled rows; Global Operations has the owner's paragraph and a 2 × 2 grid of countries, each a 28 x 21 px drawn flag (4:3, 3 px radius, hairline edge) with name and steel role; the two cards sit side by side from 1024 px. Experience is a timeline: a 2 px line in the line colour, 16 px dots, outlined steel-grey for earlier roles and filled cobalt with a cobalt-tint ring for the current one. Schematic (PP-025): stations are rounded boxes with a steel ID (S01-S10, 9 px, tabular figures), a line symbol in the ink stroke (gantry, camera with dashed field of view, reject pusher) and cobalt number balloons; feeders and peripherals use the same stroke vocabulary; the selected topic is cobalt-tinted and everything else fades to 45 % opacity, while unselected balloons keep an opaque disc in a lighter cobalt. Link preview (PP-021): 1200 x 630 card in the site palette: white with the drawing grid, name 64 px, title line 27 px steel, headline 44 px cobalt, portrait 330 px rounded square, cobalt-deep band with the white label; regenerate with npm run generate:link-preview after changing the name, title line, headline or portrait. Type scale (PP-017): page title 44 px on desktop (scales with its column), section headings up to 36 px (28 px on phones), panel headings 22 px, item titles 19 px, body 17 px, interface text 15 px, labels, meta and captions 14 px. Spacing: 16 px under section headings, 32 px from introductions to content, panel padding 24 px (phones) and 32 px (desktop), contact panel 40 px. Paragraphs use the body colour; steel is for meta and captions only. Desktop widths (PP-015): from 1024 px, sections use the full container width; long introductions are set in two columns and panel text runs to the panel edge, so no text wraps early beside empty space. Diagrams are original line drawings in the Cleanroom palette: ink strokes 1–2 px, mist and white fills, cobalt for the selected item. The process flow uses the phase icons and plain arrows. The equipment layout follows layout-drawing conventions: top view, guarding as a heavy outline with door swings, a closed-loop transfer track with pallets and direction arrows, stations as blocks carrying numbered balloons for every topic they serve, feeders and peripherals outside the guarding, and the caption "Schematic, not to scale. Not a specific machine." Pattern (PP-014): a drawing grid like engineering graph paper (8 px minor, 40 px major lines, cobalt at 4–11 % on light surfaces, white at 4–8 % on deep blue), used at the top right of the hero (fading out before the text), behind the Equipment Layout section (mist drawing sheet) and in the deep-blue contact panel. Colour is added only with the approved blues: cobalt glance figures, a cobalt-tint Working Standards panel and a cobalt-deep contact panel with white buttons. The hero carries the owner's portrait (rounded square, 88 px on phones, 132 px from 768 px, 184 px from 1024 px with a 28 px name). No decorative animation; motion is limited to responses to the visitor's actions and respects reduced motion. An opened phase scrolls its heading to just below the sticky bar (PP-027), after the phase above has closed.

The hero pairs a short introduction and one Experience link with the full summary card. The card sits beside the profile from 1024 px and stacks below it at smaller widths. Sections render at full opacity as the visitor scrolls. The machine schematic progressively enhances a readable list of topics into a selection control.
