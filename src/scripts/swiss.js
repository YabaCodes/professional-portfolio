function bindDirectionInteractions(root) {
  const links = Array.from(root.querySelectorAll(".portfolio-nav a"));
  const sections = links.map((link) => root.querySelector(link.hash));
  let destination;
  function markSection() {
    const line = bar.getBoundingClientRect().bottom + 3;
    const atEnd =
      window.scrollY + window.innerHeight >=
      document.documentElement.scrollHeight - 2;
    const current = atEnd
      ? sections.at(-1)
      : sections.findLast(
          (section) => section.getBoundingClientRect().top <= line,
        ) || sections[0];
    const active = destination || links[sections.indexOf(current)];
    if (active.hasAttribute("aria-current")) return;
    links.forEach((link) => link.removeAttribute("aria-current"));
    active.setAttribute("aria-current", "location");
    const nav = active.parentElement;
    const item = active.getBoundingClientRect(),
      frame = nav.getBoundingClientRect();
    if (item.left < frame.left) nav.scrollLeft += item.left - frame.left;
    if (item.right > frame.right) nav.scrollLeft += item.right - frame.right;
  }
  for (const link of links) {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
        return;
      destination = link;
      markSection();
    });
  }
  function resumeTracking() {
    destination = null;
    markSection();
  }
  for (const type of ["wheel", "touchstart", "pointerdown", "keydown"]) {
    window.addEventListener(
      type,
      () => {
        destination = null;
      },
      { passive: true },
    );
  }
  let sectionObserver;
  function observeSections() {
    sectionObserver?.disconnect();
    const activationLine = Math.ceil(bar.getBoundingClientRect().bottom + 3);
    sectionObserver = new IntersectionObserver(markSection, {
      rootMargin:
        "0px 0px -" + Math.max(0, innerHeight - activationLine) + "px 0px",
    });
    sections.forEach((section) => sectionObserver.observe(section));
    markSection();
  }
  const choices = root.querySelectorAll("[data-mode-choice]");
  const bar = root.querySelector(".site-bar");
  new IntersectionObserver(
    ([entry]) => {
      bar.classList.toggle("is-floating", entry.boundingClientRect.bottom < 0);
    },
    { rootMargin: "16px 0px 0px 0px" },
  ).observe(bar.previousElementSibling);
  const syncHeight = () =>
    root.style.setProperty("--bar-height", bar.offsetHeight + "px");
  syncHeight();
  new ResizeObserver(() => {
    syncHeight();
    observeSections();
  }).observe(bar);
  window.addEventListener("resize", observeSections);
  document.addEventListener("scrollend", resumeTracking);
  const endMarker = document.createElement("span");
  endMarker.style.cssText = "display:block;height:1px";
  root.append(endMarker);
  new IntersectionObserver(markSection).observe(endMarker);
  let dark = matchMedia("(prefers-color-scheme: dark)").matches;
  try {
    const saved = localStorage.getItem("portfolio-theme");
    if (saved) dark = saved === "dark";
  } catch {}
  function applyTheme() {
    document.documentElement.toggleAttribute("data-dark", dark);
    choices.forEach((button) =>
      button.setAttribute(
        "aria-pressed",
        String((button.dataset.modeChoice === "dark") === dark),
      ),
    );
  }
  applyTheme();
  choices.forEach(
    (button) =>
      (button.onclick = () => {
        dark = button.dataset.modeChoice === "dark";
        applyTheme();
        try {
          localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
        } catch {}
      }),
  );

  const strip = root.querySelector("[data-flow-strip]");
  const pill = root.querySelector("[data-flow-pill]");
  const flowBtns = Array.from(root.querySelectorAll("[data-flow-btn]"));
  const phaseCards = Array.from(root.querySelectorAll("[data-phase-card]"));

  function movePill(btn) {
    if (!pill || !btn || !strip) return;
    const sRect = strip.getBoundingClientRect();
    const bRect = btn.getBoundingClientRect();
    if (!bRect.width) return;
    pill.style.width = `${bRect.width}px`;
    pill.style.height = `${bRect.height}px`;
    pill.style.transform = `translate3d(${bRect.left - sRect.left - 1}px, ${bRect.top - sRect.top - 1}px, 0)`;
  }

  function selectPhase(id, toggleIfOpen = false) {
    const targetCard = phaseCards.find((c) => c.dataset.phaseCard === id);
    const alreadyOpen = targetCard?.classList.contains("is-open");
    const activeId = toggleIfOpen && alreadyOpen ? null : id;

    const activeIndex = activeId
      ? phaseCards.findIndex((card) => card.dataset.phaseCard === activeId)
      : -1;

    flowBtns.forEach((btn) => {
      const on = btn.dataset.flowBtn === activeId;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
      if (on) movePill(btn);
    });
    if (!activeId && pill) pill.style.opacity = "0";
    else if (pill) pill.style.opacity = "1";

    phaseCards.forEach((card, i) => {
      const open = card.dataset.phaseCard === activeId;
      card.classList.toggle("is-open", open);
      const btn = card.querySelector("[data-phase-toggle]");
      btn?.setAttribute("aria-expanded", String(open));
      const dot = card.querySelector("[data-phase-dot]");
      if (dot) {
        if (open) {
          dot.style.background = "var(--p-accent)";
          dot.style.color = "#fff";
          dot.style.borderColor = "var(--p-accent)";
        } else if (activeIndex > -1 && i < activeIndex) {
          dot.style.background = "var(--p-accent-tint)";
          dot.style.color = "var(--p-accent)";
          dot.style.borderColor = "var(--p-accent)";
        } else {
          dot.style.background = "var(--p-surface-subtle)";
          dot.style.color = "var(--p-muted)";
          dot.style.borderColor = "var(--p-border-strong)";
        }
      }
    });
  }

  function openPhase(card) {
    card.style.setProperty("--flow-height", strip.offsetHeight + "px");
    const previous = phaseCards.find(
      (item) => item !== card && item.classList.contains("is-open"),
    );
    previous?.classList.add("flow-leaving");
    selectPhase(card.dataset.phaseCard);
    card.querySelector("[data-phase-toggle]").focus({ preventScroll: true });
    const reduced =
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.body.classList.contains("motion-reduced");
    card.scrollIntoView({
      block: "start",
      behavior: reduced ? "instant" : "smooth",
    });
    previous?.classList.remove("flow-leaving");
  }
  flowBtns.forEach((btn) =>
    btn.addEventListener("click", () =>
      openPhase(
        phaseCards.find(
          (card) => card.dataset.phaseCard === btn.dataset.flowBtn,
        ),
      ),
    ),
  );
  phaseCards.forEach((card) => {
    card.querySelector("[data-phase-toggle]")?.addEventListener("click", () => {
      if (card.classList.contains("is-open"))
        selectPhase(card.dataset.phaseCard, true);
      else openPhase(card);
    });
  });

  // Position gliding pill once layout paints + on resize
  requestAnimationFrame(() => {
    const linkedPhase = phaseCards.find(card => "#" + card.id === location.hash);
    if (linkedPhase) openPhase(linkedPhase);
    else movePill(flowBtns[0]);
  });
  window.addEventListener("resize", () => {
    const activeBtn = flowBtns.find((b) => b.classList.contains("is-active"));
    if (activeBtn) movePill(activeBtn);
  });

  // Machine Explorer 9 topics + SVG highlight + jump-to-phase links
  const topicBtns = Array.from(root.querySelectorAll("[data-topic-btn]"));
  const panelBox = root.querySelector("[data-spot-panel-box]");
  const svg = root.querySelector(".schem-svg");

  function selectTopic(spotId) {
    const spot = topicBtns.find((btn) => btn.dataset.topicBtn === spotId);
    if (!spot) return;
    topicBtns.forEach((btn) => {
      const on = btn.dataset.topicBtn === spotId;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    svg?.querySelectorAll("[data-topics]").forEach((el) => {
      const match = (el.getAttribute("data-topics") || "")
        .split(" ")
        .includes(spotId);
      el.classList.toggle("is-active", match);
    });
    panelBox.querySelectorAll("[data-topic-panel]").forEach((panel) => {
      panel.hidden = panel.dataset.topicPanel !== spotId;
    });
  }
  selectTopic(topicBtns[0].dataset.topicBtn);

  topicBtns.forEach((btn) =>
    btn.addEventListener("click", () => {
      selectTopic(btn.dataset.topicBtn);
      const section = btn.closest("[data-machine-section]");
      if (Math.abs(section.getBoundingClientRect().top - bar.offsetHeight) < 2)
        return;
      const reduced =
        matchMedia("(prefers-reduced-motion: reduce)").matches ||
        document.body.classList.contains("motion-reduced");
      section.scrollIntoView({
        block: "start",
        behavior: reduced ? "instant" : "smooth",
      });
    }),
  );
  panelBox.addEventListener("click", (event) => {
    const button = event.target.closest("[data-jump-phase]");
    if (button) event.preventDefault();
    if (button)
      openPhase(
        phaseCards.find(
          (card) => card.dataset.phaseCard === button.dataset.jumpPhase,
        ),
      );
  });
}
bindDirectionInteractions(document.querySelector("[data-dir-root]"));
