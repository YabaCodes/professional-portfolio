# Changelog

## Unreleased
- Added linked 2D and isometric machine views, a Global Operations map, quantity badges, stacked leadership cards and title-aligned timeline markers.
- Added the full profile name, reorganized Skills and refreshed the downloadable two-page CV.
- Renamed the Lifecycle menu link to Equipment Lifecycle.

- Align lifecycle headings below both sticky controls when returning from the assembly machine.

- Keep a selected lifecycle heading below the sticky controls when the previous phase is still collapsing.

- Apply the saved color theme before the portfolio renders.

- Added the two-tone name wordmark to the sticky header with a link to Profile.

## 1.10.0 — release candidate

- Updated scroll tracking, mobile lifecycle layout, portrait, social preview and copyright footer.

### Previously published in PRs #42 and #43

- Added the approved two-page PDF CV beside “View experience”.

- Implemented the approved Swiss Precision portfolio with local IBM Plex Sans, a persistent five-link navigation bar, and light and dark themes.
- Placed Track Record first after the profile. Added compact sticky lifecycle navigation, a collapsible phase detail view, and an interactive machine example immediately before Contact.
- Grouped working standards and global operations under the experience timeline. Added direct LinkedIn and email actions at the top and bottom.

## 1.9.1 — candidate
- The "Leading Projects and People" introduction runs to the content edge from 1024 px instead of stopping at reading width beside empty space (owner feedback, as for the Technologies introduction in PP-015); "I lead" stays on one line. A responsive check now covers both introductions.

## 1.9.0 — deployed 2026-12-03 (PR #40; run 47044296824)
- New section "Leading Projects and People" after How I Work, with "Leadership" in the menus (owner's wording, approved after a private preview):
  - How I Run Projects: six areas of project-management scope (weekly planning; supplier meetings and vendor management; cross-functional coordination; progress, bottlenecks and risk escalation; executive presentations for management decisions; oversight of scope, schedule, quality and equipment performance). No budget authority is implied.
  - How I Lead: priorities and delegation for the team, a three-step decision rule (ownership by default, coaching under uncertainty, stepping in on significant impact) and its aim.
  - An "In Practice" supplier-tracker example was previewed and deferred by the owner.
- With seven sections, the desktop menu starts at 1024 px (was 900 px, where labels broke mid-word); below that, the menu button and section bar. Menu labels no longer wrap.

## 1.8.1 — deployed 2026-11-29 (PR #39; run 46226697533)
- Opening a phase (by its heading or a process-flow box) now brings its heading to the top of the screen, just below the sticky bar, with the details ready to read. The tapped heading first holds still while the phase above closes, then scrolls up; visitor scrolling, touch or keys cancel the move. The phase offset no longer doubles the page's scroll padding (headings had landed about 160 px down the screen after a flow-box jump).

## 1.8.0 — deployed 2026-11-29 (PR #38; run 46216436395)
- More cohesive cards (owner's mockups, approved after a private preview):
  - Lifecycle flow: new original line icons for the eight phases (document, handshake, drafting compass, gear, sliders, clipboard, factory, package), in steel with no tinted tile; the card of the open phase gets a cobalt outline, icon and title and `aria-current="step"`, and follows the open phase.
  - Working Standards and Global Operations as two white cards. Working Standards: the owner's five standards as a ruled checklist. Global Operations: the owner's paragraph (PP-016) followed by the four countries with drawn flags (Taiwan, Germany, Switzerland, United States), name and role. Side by side from 1024 px, with the checklist rows sharing the taller card's height; stacked below.
  - Experience as a timeline: filled cobalt dot for the current role, outlined dots for earlier roles, dates above titles, "Present" for the current role.
- Phone menu closes on a tap or click outside it and on Escape (focus returns to the toggle).

## 1.7.0 — deployed 2026-11-29 (PR #37; run 46210183051)
- Assembly Automation Technologies schematic redrawn (owner-approved after a private preview): stations labelled S01 to S10; a symbol in each station (pick-and-place gantry, inspection camera, final-inspection camera, reject pusher); tray loaders with pockets and bowl feeders with linear feeder rails; tray unloader, barcode labeling, reject bin and MES with symbols; interlocked access doors labelled; Work Piece Carriers on the loop with direction arrows and a WPC flow legend; the selected topic is highlighted and the rest fades back; topic buttons in a two-column grid.

## 1.6.0 — deployed 2026-11-29 (PR #36; run 46167337667)
- Custom domain: the site is built for https://yeabsramekdim.com/ at the domain root (Astro `site` and `base`); canonical, og:url and the link-preview image now use the domain. Checks, link tests and the résumé path rule updated from `/professional-portfolio/` to the root.

## 1.5.8 — deployed 2026-11-29 (PR #35; run 46164630789)
- New two-paragraph bio under the name (owner's text, lightly edited and approved): programs across the full equipment development lifecycle, and interests in engineering, technical program management and operational excellence.
- Search and link-preview description: "Senior Process Development Engineer and Team Lead at SHL Medical." followed by the first bio paragraph.

## 1.5.7 — deployed 2026-11-29 (PR #34; run 46161065133)
- Desktop hero: larger portrait (184 px) and name (28 px), title line on two lines (role, then employer and place), so the identity block balances the glance box. Phones unchanged.

## 1.5.6 — deployed 2026-11-28 (PR #33; run 46154003631)
- Link preview for LinkedIn and messaging apps: a 1200 x 630 card (public/link-preview.jpg) with the portrait, name, title line, headline and "Medical Device Assembly Equipment Development", in the site palette; og:image with size and alt text, and a large-image card for X/Twitter. Generated by `npm run generate:link-preview` from the approved portrait and copy; no dates or counts, so it does not go stale.

## 1.5.5 — deployed 2026-11-28 (PR #32; run 46149224363)
- Machine rates (ppm) removed from the hero summary at the owner's request; they stay in the track record (completed: 60 ppm and 20 ppm; ongoing: 160 ppm).
- Skills: the description under Automation Technology removed (no other group had one).
- Title case for headings, subheadings and labels: skill groups, Technologies topics, Track Record, glance labels, "My Role", "Lifecycle Steps", "Technical Responsibilities", "Key Deliverables" and the "How I Work" menu link. New check keeps them in title case.

## 1.5.4 — deployed 2026-11-28 (PR #31; run 46130877893)
- Hero summary: completed automated assembly machines run from 20 to 60 ppm; the two fully automated machines in development run at 160 ppm. Track record: range up to 160 ppm; the two ongoing machines marked 160 ppm.
- Technologies: feeding by bowl feeders and tray loaders, both integrable with an automated storage and retrieval system (ASRS) for automated feeding and replenishment; "pallet" becomes Work Piece Carrier (WPC); AS/RS becomes ASRS; final inspection reworded by the owner; new section introduction in the owner's words.

## 1.5.3 — deployed 2026-11-28 (PR #30; run 46127265521)
- Fix: opening a phase below an open one no longer pulls the tapped heading up and out of view (most visible on phones and in Safari). The tapped heading stays in place while the phase above closes, and its details open downward.

## 1.5.2 — deployed 2026-11-28 (PR #29; run 46118778673)
- One type scale: page title 44 px > section headings 36 px > panel headings 22 px > item titles 19 px > body 17 px > interface 15 px > labels, meta and captions 14 px. Education and Publications headings now match other sections, in equal columns.
- One spacing rhythm: 16 px under section headings, 32 px from introductions to content; panel padding 24 px on phones and 32 px on desktop (contact 40 px).
- All paragraph text in the body colour (steel only for meta and captions); blue track-record counts.
- New check: one size per text role, and the page title larger than section headings.

## 1.5.1 — deployed 2026-11-28 (PR #28; run 46115528930)
- Working Standards becomes "Working Standards & Global Operations", with the owner's own wording on GMP, GDP, QMS, project management and risk assessment, and on international collaboration and travel.

## 1.5.0 — deployed 2026-11-28 (PR #27; run 46113573496)
- Rename Equipment Layout to Assembly Automation Technologies (menu: Technologies) with a new introduction; add topic 9, MES integration, drawn as an MES box with a data link to the machine; topic 4 becomes Process monitoring and optimization.
- Glance box: 4+ years of medical device assembly equipment development (counted from February 2022 at build time), 12 equipment projects completed (4 automated assembly machines, 8 manual assembly fixtures) and CapEx up to USD 10M per fully automated machine.
- Track record: range of machines (low-volume semi-automated for clinical trials, design analysis and DV, to high-volume fully automated at 60 ppm) and completed items by type, including the SMART flexible robotic assembly line (20 ppm) and final assembly machines for QC batch release.
- Experience: the SMART line program, as lead project engineer, under Project Engineer.
- Desktop layout uses the full width: lifecycle introduction in two columns, full-width flow, phases and track record; panel text no longer wraps early; contact buttons stacked on the right.

## 1.4.0 — deployed 2026-11-28 (PR #26; run 46108062504)
- Add the owner's portrait to the hero beside his name and title (cropped, metadata removed, served as responsive WebP).
- New headline "From Concept to Mass Production", on one line on tablets and desktops; the glance box stays beside the copy.
- Add colour and a subtle pattern: an engineering drawing grid (top of the hero, Equipment Layout section, contact panel), blue glance figures, a light-blue Working Standards panel and a deep-blue contact panel, all within the approved palette.
- Contact buttons read "Connect on LinkedIn" and "Connect by Email" and share one style.

## 1.3.0 — deployed 2026-11-28 (PR #25; run 46102675510)
- Add a process-flow diagram (01–08) before the phase details; each box opens its phase.
- Add the Equipment Layout section: an original schematic top view of an automated assembly machine with a closed-loop transfer system (ten stations, feeding all around, a single reject station before unloading), numbered callouts and eight topics linked to the lifecycle.
- Remove the contact buttons from the hero; add a sticky section bar on phones and a sticky header on desktop.
- Plain section headings; clearer glance wording; skills trimmed to the owner's own items; fix stretched skill chips on desktop.
- New original phase icons; small page script for opening phases from links, switching layout topics and marking the current section.

## 1.2.0 — deployed 2026-11-28 (PR #24; run 46089002324)
- Redesign the at-a-glance box: two large machine figures (11 developments completed: 3 automated and 8 manual assembly; 3 ongoing: automated assembly machines), then 4 countries (based in Taiwan; testing and installation in Germany, Switzerland and the US), PMP and the patent.
- Name Taiwan as the owner's base in the international sentence; rename the track record's "In progress" to "Ongoing".

## 1.1.0 — deployed 2026-11-28 (PR #23; run 46087502809)
- Replace the delivery section with the owner's own wording: "Manufacturing Equipment Development Lifecycle", eight steps (01–08) with short titles and keyword lines, each opening to a one-line description, technical responsibilities and key deliverables. Step 04 is "Equipment Development & Commissioning".
- Show automation skills as separate chips with the specification, design review and testing note.

## 1.0.0 — launched 2026-11-28 (PR #22; deploy run 46075734165)
- Enable publication: the page is indexable, robots.txt allows crawling, the prelaunch notice is removed and the internal design specimen is pruned from the published artifact.
- Launch without a résumé PDF by owner decision; the release gate now requires only the approved LinkedIn and email, and still enforces an exact PDF if a résumé is approved later.
- Accept approval references from any portfolio milestone (PP-0NN). Update release, MVP, production-preparation and responsive checks and their unit tests for production mode.

## 0.16.0 — accepted 2026-11-27 (PR #21; not deployed)
- Apply the owner-selected Cleanroom look: white and mist surfaces, ink text, one cobalt accent, Instrument Sans, pill buttons, a numbered phase stepper that marks finished and open phases, and a track record box.
- Rewrite the delivery procedure from the owner's own description with eight standard phases (URS to validation, handover and mass production), including IQ, OQ and PQ at process integration, FAT and SAT; remove details that came from the job description.
- Add owner-approved figures (machines and fixtures completed and in progress), international work in Germany, Switzerland and the US, and "(Team Lead)" on the senior role; merge the separate team-lead record into it (three roles).
- Replace three font packages with one; remove the unused illustration; rewrite the internal design specimen; update palette, content and browser checks. Release flag, noindex and manual-only deployment unchanged. No deployment.

## 0.15.0 — accepted 2026-11-26 (PR #20; not deployed)
- Rebuild the site as a one-page résumé centred on the owner's standard machine-delivery procedure: hero, six-phase accordion, practice band, experience, grouped skills, education, certifications, publications, patent and contact.
- Remove all individual project examples: the Work page and four case studies, Expertise, Insights, Engineering Lab and the OEE analyzer, plus the separate About, Research and Contact pages, their collections, components, engineering modules and unit tests.
- Publish the owner-approved wording (PP-008-COPY-001) and add the approved email contact item `yeabcb@gmail.com` (PP-008-EMAIL-001). Résumé remains pending.
- Remove approval and evidence labels from visitor-facing text; add CSS-only motion with reduced-motion support; close the mobile menu after a section is chosen.
- Rewrite build, MVP, production-prep, responsive/axe and performance checks for the single page. Release flag, noindex and manual-only deployment unchanged. No deployment.

## 0.14.1 — accepted 2026-11-25 (PR #19; not deployed)
- Publish only the explicitly owner-approved LinkedIn Contact destination `https://www.linkedin.com/in/yabam`, with approved label `Connect on LinkedIn`, as a public-repository item.
- Update prelaunch privacy, release-contract and responsive/axe regression checks to permit this exact link and continue rejecting other contact destinations and all résumé assets.
- Preserve disabled Pages deployment, `noindex, nofollow`, empty résumé approval fields, employer confidentiality and separate owner merge authorization. No website deployment.

## 0.14.0 — accepted 2026-11-25 (PR #18; not deployed)
- Make integrated content/privacy regression fail closed in both prelaunch and separately authorized production release states; preserve all accepted evidence and synthetic labels.
- Add contact/résumé production-mode browser assertions and release-workflow parity contract; the manual deployment job now runs MVP/metadata, privacy, links, accessibility and local lab diagnostics.
- Record mobile/desktop Chromium timing/resource evidence and preview screenshots without claiming field Core Web Vitals or manual screen-reader certification.
- Document remaining exact personal-content, production-hostname, real device, employer-policy and manual Pages launch approvals. No contact addresses, PDFs, personal data, Pages activation or deployment.

## 0.13.0 — accepted 2026-11-25 (PR #17; not deployed)
- Prepare production-only static artifact exclusion for the internal design specimen and conditional indexing; prelaunch flag/noindex and manual-only deploy remain unchanged.
- Add synthetic fixture tests for the fail-closed release transformation, full-page metadata/canonical/privacy readiness audit and production-mode-aware responsive assertions.
- Strengthen manual release precondition to require exact, separately approved contact/résumé records and a public PDF asset. Do not commit personal information or the résumé.
- Update separate editorial, confidentiality, accessibility, performance and protected-launch closure register. No Pages activation, production QA certification or deployment.

## 0.12.0 — accepted 2026-11-25 (PR #16; not deployed)
- Implement approved Lab-led Insights landing page with EL-001 featured, existing research/work navigation and evidence disclosures; no fabricated articles.
- Remove public Design System navigation while retaining the noindexed internal specimen for prelaunch visual QA; prelaunch footer indicator is conditional on release state.
- Add fail-closed, empty contact/résumé approval-gated configuration and unit tests; preserve previous content, noindex, privacy guards and manual-only deployment.
- Extend browser/content audits and document PP-007B owner-specific blockers and closure evidence. No dependencies, personal contact details, résumé assets or publication.

## 0.11.0 — accepted 2026-11-24 (PR #15; not deployed)
- Add full EL-001 independent Manufacturing Performance & OEE Analyzer with real time/count inputs, synthetic scenarios, accessible interactive charts, time-loss breakdown and conservative engineering interpretation.
- Strengthen pure model conservation and roundoff protection, define zero-output factor semantics, add edge/property and interactive browser tests; integrate Lab, CS-002 and COMP-010.
- Retain distinct percentage-based case-study preview, avoid employer data and update audit to one implemented independent demonstration. No additional dependencies, private contact destinations or deployment.

## 0.10.0 — accepted 2026-11-23 (PR #14; not deployed)
- Implement approved privacy-first Contact/Résumé editorial presentation and navigable opportunities CTA, without unapproved destinations, forms or PDF assets.
- Add integrated prelaunch MVP audit and CI gate, explicit unresolved contact/résumé/Lab/Insights/production blockers, contact-responsive and navigation checks.
- Preserve prior sections, existing evidence protections and disabled deployment. Not launch ready.

## 0.9.0 — accepted 2026-11-23 (PR #13; not deployed)
- Implement approved Research & Innovation page, verified author-order bibliography and DOI links for PUB-001–003, patent PAT-001 and ORCID researcher identity.
- Add original illustrated faucet schematic with independent/uncertified disclaimer; link CS-004 and COMP-002/013–016 to independently referenced records.
- Add bibliography, grant, evidence-anchor and responsive tests. No confidential or unsupported data, dependencies or deployment.

## 0.8.0 — accepted 2026-11-23 (PR #12; not deployed)
- Implement the approved sixteen competency groups and four-pillar Expertise page with accessible progressive filtering.
- Link owner-approved experience, owner-confirmed qualifications and published research; derive case-study backlinks, preserve standalone evidence distinctions and keep full Lab tools planned.
- Add graph, exact-mapping, responsive interaction and navigation tests. No deployment or new dependencies.

## 0.7.0 — accepted 2026-11-22 (PR #11; not deployed)
- Implement approved CS-003 technical program leadership case study with functional team leadership, general methodology and qualitative outcomes.
- Add independent readiness decision-support example, original conceptual program architecture, pure validation and exhaustive maturity-combination tests, browser interaction and reset checks.
- Complete four flagship case-study implementations; preserve previous research and OEE examples. No confidential information or authorized deployment.

## 0.6.3 — accepted 2026-11-22 (PR #10; not deployed)
- Implement approved CS-002 thematic performance optimization case study and original illustrative analytics artwork.
- Add interactive synthetic OEE percentage-factor example, independently tested loss decomposition and reset/keyboard regression checks; full EL-001 remains planned.
- Preserve existing case studies, no actual employer performance data or new deployment authorization.

## 0.6.2 — accepted 2026-11-22 (PR #9; not deployed)
- Implement approved CS-001 thematic equipment development case study: contributions, lifecycle, generic trade-offs, independent positioning schematics and planned tools.
- Add reusable engineering trade-off, conceptual system and positioning example components; distinguish professional experience from independently verified research.
- Preserve CS-004, expand browser regression to both case studies. No confidential details or quantitative employer outcomes; no deployment.

## 0.6.1 — accepted 2026-11-22 (PR #8; not deployed)
- Implement approved CS-004 research case study, reusable case-study cards and detail presentation, original conceptual illustration and sourced normalized comparison.
- Extend schema and browser regression checks for case-study content and navigation.
- Other three case studies remain pending individual approvals; v0.7.0 reserved for full milestone. No deployment.

## 0.6.0 — accepted 2026-11-22 (PR #7; not deployed)
- Implement approved homepage, credibility indicators and professional profile.
- Render collection-backed career progression and education/certifications, with functional leadership assignment and leadership philosophy.
- Preserve actual date precision; distinguish owner-confirmed credentials from independently sourced records.
- No case-study content, detailed publication records, ORCID, or new deployment authorization.

## 0.5.0 — accepted 2026-11-22 (PR #5; not deployed)
- Add static output integrity and size budgets, internal link/fragment/asset audit, main-branch CI regression.
- Add disabled launch manifest, fail-closed release gate and manual-only Pages deployment workflow.
- No activation or publication; no new dependencies.

## 0.4.0 — accepted 2026-11-22 (PR #4; not deployed)
- Add eight strict, approval-only content collections and cross-record integrity validation.
- Add content-backed index lists, detail route templates, evidence labels and relationship displays.
- Add pure TypeScript OEE calculations with input validation and synthetic native unit tests.
- Keep collections empty pending explicit publication approval; no interactive lab UI or deployment.

## 0.3.0 — accepted 2026-11-22 (PR #3; not deployed)
- Introduce shared application shell, accessible responsive navigation, footer, metadata and article layout.
- Add all seven primary route shells and nested lab; preserve design specimen.
- Add reusable content cards and evidence disclosures, plus navigation and page accessibility verification.

## 0.2.0 — accepted 2026-11-22 (PR #2; not deployed)
- Implement approved Technical Editorial design tokens, responsive grids, type hierarchy, focus and reduced-motion rules.
- Add local font integrations, wordmark, geometric monogram/favicon and independent conceptual illustration.
- Replace blank development page with a noindex design specimen; not the final homepage.
- Add token contrast and responsive browser smoke checks.

## 0.1.0 — accepted 2026-11-22 (PR #1; not deployed)
- Add publication-safe governance documentation.
- Establish static Astro/Tailwind/TypeScript scaffold, committed dependency lockfile and initial check/build CI.
- Configure project-relative Pages base for later deployment; deployment disabled.
