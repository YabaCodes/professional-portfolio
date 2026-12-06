/**
 * Small progressive enhancements for the one-page résumé. Everything they touch is readable
 * without them: phases open natively and the equipment layout lists every topic.
 */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1. Opening a phase brings its heading to the top of the screen (below the sticky bar), with the
//    details ready to read. Opening a phase also closes the open one (exclusive accordion), which
//    shrinks with a short animation (0.3 s); a phase above the tapped one would pull the heading up
//    and out of view, and a scroll started now would aim at a moving target. So: keep the tapped
//    heading where it is on screen until the closing phase has settled (Safari has no scroll
//    anchoring of its own), then scroll it to the top. Touch, wheel or key input from the visitor
//    cancels both, so their own scrolling always wins.
const settleMs = reduceMotion ? 0 : 340;
let scrollRequest = 0;
for (const type of ['wheel', 'touchstart', 'keydown']) window.addEventListener(type, () => { scrollRequest++; }, { passive: true });
function bringToTop(item: HTMLElement, holdInPlace: boolean): void {
  const request = ++scrollRequest;
  const summary = item.querySelector<HTMLElement>('summary') ?? item;
  const top = summary.getBoundingClientRect().top;
  const until = performance.now() + settleMs;
  const step = () => {
    if (request !== scrollRequest) return;
    if (holdInPlace) {
      const drift = summary.getBoundingClientRect().top - top;
      if (Math.abs(drift) >= 1) window.scrollBy({ top: drift, behavior: 'instant' });
    }
    if (performance.now() < until) { requestAnimationFrame(step); return; }
    item.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  };
  requestAnimationFrame(step);
}

// 1a. Links to a lifecycle step (#phase-<id>), such as the process-flow boxes, open that step.
function openPhase(id: string, scroll: boolean): void {
  const item = document.getElementById('phase-' + id);
  const details = item?.querySelector('details');
  if (!item || !details) return;
  details.open = true;
  if (scroll) bringToTop(item, false);
}
document.addEventListener('click', event => {
  const link = (event.target as Element | null)?.closest?.('a[href^="#phase-"]');
  if (!link) return;
  event.preventDefault();
  const id = link.getAttribute('href')!.slice('#phase-'.length);
  openPhase(id, true);
  history.replaceState(null, '', '#phase-' + id);
});
if (location.hash.startsWith('#phase-')) openPhase(location.hash.slice('#phase-'.length), false);

// 1b. Tapping a phase heading to open it.
document.addEventListener('click', event => {
  const summary = (event.target as Element | null)?.closest?.<HTMLElement>('details.phase > summary');
  const details = summary?.parentElement as HTMLDetailsElement | undefined;
  const item = details?.closest<HTMLElement>('[data-phase]');
  if (!summary || !details || !item || details.open) return;
  bringToTop(item, true);
});

// 1c. Keep the process flow in step with the phase that is open below.
const flowBoxes = document.querySelectorAll<HTMLAnchorElement>('[data-flow]');
const markFlow = () => {
  const open = document.querySelector<HTMLDetailsElement>('details.phase[open]');
  const id = open?.closest('[data-phase]')?.getAttribute('data-phase') ?? null;
  flowBoxes.forEach(box => {
    const current = box.dataset.flow === id;
    box.classList.toggle('is-active', current);
    if (current) box.setAttribute('aria-current', 'step'); else box.removeAttribute('aria-current');
  });
};
document.querySelectorAll<HTMLDetailsElement>('details.phase').forEach(details => details.addEventListener('toggle', markFlow));
markFlow();

// 2. Single-choice group: machine-explorer topics.
document.querySelectorAll<HTMLElement>('[data-explorer]').forEach(root => {
  const controls = root.querySelector<HTMLElement>('[data-spot-controls]');
  const panelGroup = root.querySelector<HTMLElement>('[data-spot-panels]');
  const choices = Array.from(root.querySelectorAll<HTMLButtonElement>('button[data-spot]'));
  const panels = root.querySelectorAll<HTMLElement>('[data-spot-panel]');
  const firstTopic = choices[0]?.dataset.spot;
  if (!controls || !panelGroup || !firstTopic) return;

  const select = (topic: string) => {
    for (const button of choices) {
      const active = button.dataset.spot === topic;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    }
    for (const panel of panels) panel.hidden = panel.dataset.spotPanel !== topic;
    // A station can serve several topics, such as both assembly and inspection.
    root.querySelectorAll<SVGElement>('[data-topics]').forEach(element => {
      element.classList.toggle('is-active', (element.dataset.topics ?? '').split(' ').includes(topic));
    });
  };
  for (const button of choices) button.addEventListener('click', () => select(button.dataset.spot!));
  select(firstTopic);
  panelGroup.setAttribute('aria-live', 'polite');
  controls.hidden = false;
});

// 3. The section bar marks the section being read and keeps its link in view.
const barLinks = new Map(Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-section-link]')).map(a => [a.dataset.sectionLink!, a]));
if (barLinks.size && 'IntersectionObserver' in window) {
  const bar = document.querySelector<HTMLElement>('.section-bar ul');
  const sectionObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const link = barLinks.get(entry.target.id);
      if (!link) continue;
      barLinks.forEach(a => a.removeAttribute('aria-current'));
      link.setAttribute('aria-current', 'true');
      if (bar && getComputedStyle(bar).display !== 'none') {
        bar.scrollTo({ left: link.offsetLeft - 16, behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    }
  }, { rootMargin: '-30% 0px -60% 0px' });
  barLinks.forEach((_, id) => { const section = document.getElementById(id); if (section) sectionObserver.observe(section); });
}
