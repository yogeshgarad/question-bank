// Renders the top nav and the accordion for the selected tab.
// Each data/*.js file pushes a section into window.QB_SECTIONS.

(function () {
  const sections = window.QB_SECTIONS || [];
  const nav = document.getElementById("nav");
  const accordion = document.getElementById("accordion");
  const titleEl = document.getElementById("section-title");
  const descEl = document.getElementById("section-desc");
  const searchEl = document.getElementById("search");
  const subtabsEl = document.getElementById("subtabs");
  const emptyEl = document.getElementById("empty");

  // Escape text so code examples show as text, not HTML.
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  // Colored labels: [["Angular", "angular"], ...]. The second value is the color (see .tag-* in styles.css).
  function renderTags(tags) {
    if (!tags) return "";
    return `<span class="tags">${tags
      .map(([text, color]) => `<span class="tag tag-${color}">${text}</span>`)
      .join("")}</span>`;
  }

  function renderNav(activeId) {
    nav.innerHTML = sections
      .map(
        (s) =>
          `<a href="#${s.id}" class="${s.id === activeId ? "active" : ""}">${s.label}</a>`
      )
      .join("");
  }

  // Practice question: the answer stays hidden until opened.
  // Coding items show code then notes; scenarios (practice: true) show bullets then code.
  function renderPractice(item, points) {
    const example = item.example
      ? `<pre><code>${escapeHtml(item.example.trim())}</code></pre>`
      : "";
    const code = item.solution
      ? `<pre><code>${escapeHtml(item.solution.trim())}</code></pre>`
      : "";
    return `
          <h4>Question</h4>
          <p>${item.definition}</p>
          ${example}
          <details class="solution">
            <summary>${item.practice ? "Show answer" : "Show solution"}</summary>
            ${item.practice ? points + code : code + points}
          </details>`;
  }

  function renderItem(item, index) {
    const example = item.example
      ? `<h4>Example</h4><pre><code>${escapeHtml(item.example.trim())}</code></pre>`
      : "";
    const summary = item.summary
      ? `<span class="acc-summary">${item.summary}</span>`
      : "";
    // Optional extras:
    //   points:  ["bullet", ...]                 short answer bullets
    //   diagram: "<div class='dg'>...</div>"      visual (trusted HTML from data files)
    //   solution: "code"                          makes it a practice question (see renderPractice)
    //   compile: { from, to, input, output }      side-by-side "source → result" code
    const points = item.points
      ? `<ul class="points">${item.points.map((p) => `<li>${p}</li>`).join("")}</ul>`
      : "";
    const diagram = item.diagram ? `<h4>Visual</h4>${item.diagram}` : "";
    const compile = item.compile
      ? `<h4>${item.compile.title || "Example"}</h4>
         <div class="compile">
           <div><span class="compile-label">${item.compile.from}</span>
             <pre><code>${escapeHtml(item.compile.input.trim())}</code></pre></div>
           <div class="compile-arrow" aria-hidden="true">→</div>
           <div><span class="compile-label">${item.compile.to}</span>
             <pre><code>${escapeHtml(item.compile.output.trim())}</code></pre></div>
         </div>`
      : "";
    const tagText = (item.tags || []).map(([text]) => text).join(" ");
    const searchText = [item.title, item.summary, tagText, item.definition, (item.points || []).join(" ")]
      .join(" ")
      .replace(/<[^>]+>/g, "")
      .toLowerCase();
    const body = item.solution || item.practice
      ? renderPractice(item, points)
      : `
          <h4>${item.points ? "Answer" : "Definition"}</h4>
          <p>${item.definition}</p>
          ${points}
          ${diagram}
          ${compile}
          ${example}`;
    return `
      <div class="acc-item" data-search="${escapeHtml(searchText).replace(/"/g, "&quot;")}">
        <button class="acc-header" type="button" aria-expanded="false">
          <span class="acc-num">${index + 1}</span>
          <span class="acc-text">
            <span class="acc-title">${item.title}</span>
            ${summary}
            ${renderTags(item.tags)}
          </span>
          <span class="acc-icon" aria-hidden="true"></span>
        </button>
        <div class="acc-body">${body}
        </div>
      </div>`;
  }

  // A section has either `groups` (each with title, description, items)
  // or a plain `items` list, shown as one untitled group.
  function getGroups(section) {
    return section.groups || [{ items: section.items || [] }];
  }

  function renderGroup(group, index) {
    const head = group.title
      ? `<h2 class="group-title">${index + 1}. ${group.title}</h2>` +
        (group.description ? `<p class="group-desc">${group.description}</p>` : "") +
        (group.diagram ? `<div class="group-diagram">${group.diagram}</div>` : "")
      : "";
    return `
      <section class="group">
        ${head}
        <div class="acc-grid">${group.items.map(renderItem).join("")}</div>
      </section>`;
  }

  // Sub-tabs, for sections that have `tabs` (each with id, label, description, groups).
  function renderSubtabs(section, activeTab) {
    subtabsEl.hidden = !activeTab;
    subtabsEl.innerHTML = (section.tabs || [])
      .map(
        (t) =>
          `<a href="#${section.id}/${t.id}" class="${t === activeTab ? "active" : ""}">${t.label}</a>`
      )
      .join("");
  }

  // hash: "section" or "section/tab"
  function renderSection(hash) {
    const [id, tabId] = hash.split("/");
    const section = sections.find((s) => s.id === id) || sections[0];
    if (!section) return;
    const tabs = section.tabs || [];
    const tab = tabs.find((t) => t.id === tabId) || tabs[0];
    const groups = getGroups(tab || section);
    renderNav(section.id);
    titleEl.textContent = section.label;
    descEl.textContent = (tab || section).description || "";
    renderSubtabs(section, tab);
    accordion.innerHTML = renderTags((tab || section).tags) + groups.map(renderGroup).join("");
    searchEl.value = "";
    emptyEl.hidden = groups.some((g) => g.items.length > 0);
  }

  function setOpen(item, open) {
    item.classList.toggle("open", open);
    item.querySelector(".acc-header").setAttribute("aria-expanded", String(open));
  }

  // Toggle on header click.
  accordion.addEventListener("click", (e) => {
    const header = e.target.closest(".acc-header");
    if (!header) return;
    const item = header.parentElement;
    setOpen(item, !item.classList.contains("open"));
  });

  document.getElementById("expand-all").addEventListener("click", () => {
    accordion.querySelectorAll(".acc-item:not([hidden])").forEach((i) => setOpen(i, true));
  });
  document.getElementById("collapse-all").addEventListener("click", () => {
    accordion.querySelectorAll(".acc-item").forEach((i) => setOpen(i, false));
  });

  // Filter items in the current tab; hide groups with no matches.
  searchEl.addEventListener("input", () => {
    const q = searchEl.value.trim().toLowerCase();
    let visible = 0;
    accordion.querySelectorAll(".group").forEach((group) => {
      let groupVisible = 0;
      group.querySelectorAll(".acc-item").forEach((item) => {
        const match = item.dataset.search.includes(q);
        item.hidden = !match;
        if (match) groupVisible++;
      });
      group.hidden = groupVisible === 0;
      visible += groupVisible;
    });
    emptyEl.hidden = visible > 0;
  });

  window.addEventListener("hashchange", () => renderSection(location.hash.slice(1)));
  renderSection(location.hash.slice(1));
})();
