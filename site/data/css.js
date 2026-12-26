// CSS / SCSS tab.
// Item fields: title, summary, definition (one-line answer), points (bullets),
//              diagram (trusted HTML visual), compile ({ from, to, input, output }), example.
(window.QB_SECTIONS = window.QB_SECTIONS || []).push({
  id: "css",
  label: "CSS/SCSS",
  description: "High-impact CSS and SCSS interview questions with visuals.",
  groups: [
    // ------------------------------------------------------------------
    {
      title: "CSS Fundamentals",
      description: "How the browser sizes boxes and decides which rule wins.",
      items: [
        {
          title: "What is the CSS Box Model?",
          summary: "Content, padding, border, margin.",
          definition: "Every element is a rectangular box made of four layers, from inside out.",
          points: [
            "<b>Content</b>: text or image; sized by <code>width</code> / <code>height</code>.",
            "<b>Padding</b>: space inside the border; takes the background colour.",
            "<b>Border</b>: line around the padding.",
            "<b>Margin</b>: space outside the border; always transparent.",
            "<code>box-sizing: content-box</code> (default): width = content only, so padding and border are added on top.",
            "<code>box-sizing: border-box</code>: width includes padding and border. Most projects set it globally.",
            "Vertical margins of stacked blocks <b>collapse</b>: 20px + 30px gives a 30px gap, not 50px.",
          ],
          diagram: `
<div class="dg">
  <div class="bm bm-margin"><span class="bm-label">margin</span>
    <div class="bm bm-border"><span class="bm-label">border</span>
      <div class="bm bm-padding"><span class="bm-label">padding</span>
        <div class="bm-content">content (width × height)</div>
      </div>
    </div>
  </div>
  <p class="dg-cap">width: 200px; padding: 20px; border: 5px → content-box total = 250px, border-box total = 200px.</p>
</div>`,
          example: `*, *::before, *::after {
  box-sizing: border-box; /* width now includes padding + border */
}

.card {
  width: 200px;
  padding: 20px;
  border: 5px solid #333;
  margin: 16px;
}`,
        },
        {
          title: "How does CSS Specificity work?",
          summary: "Decides which selector wins.",
          definition:
            "When two rules target the same element, the one with the higher specificity score wins. The score is compared column by column, left to right.",
          points: [
            "<b>Inline style</b> <code>style=\"\"</code>: 1,0,0,0 (highest).",
            "<b>ID</b> <code>#id</code>: 0,1,0,0.",
            "<b>Class, attribute, pseudo-class</b> <code>.btn [type] :hover</code>: 0,0,1,0.",
            "<b>Element, pseudo-element</b> <code>div ::before</code>: 0,0,0,1.",
            "<code>*</code> and combinators (<code>&gt; + ~</code>) add 0.",
            "<code>!important</code> beats all normal rules; avoid it, it makes overrides hard.",
            "Equal score → the rule written <b>later</b> wins.",
          ],
          diagram: `
<div class="dg">
  <table class="dg-table">
    <tr><th>Selector</th><th>Inline</th><th>ID</th><th>Class / attr / :pseudo</th><th>Element</th><th>Score</th></tr>
    <tr><td><code>p</code></td><td>0</td><td>0</td><td>0</td><td>1</td><td>0,0,0,1</td></tr>
    <tr><td><code>.card p</code></td><td>0</td><td>0</td><td>1</td><td>1</td><td>0,0,1,1</td></tr>
    <tr><td><code>.card .title:hover</code></td><td>0</td><td>0</td><td>3</td><td>0</td><td>0,0,3,0</td></tr>
    <tr><td><code>#nav a</code></td><td>0</td><td>1</td><td>0</td><td>1</td><td><b>0,1,0,1</b> ✔ wins over the rows above</td></tr>
    <tr><td><code>style="color:red"</code></td><td>1</td><td>0</td><td>0</td><td>0</td><td>1,0,0,0</td></tr>
  </table>
  <p class="dg-cap">One ID beats any number of classes: 0,1,0,0 &gt; 0,0,10,0.</p>
</div>`,
          example: `<a id="home" class="link">Home</a>

#home      { color: green; } /* 0,1,0,0 → wins */
.link      { color: blue;  } /* 0,0,1,0 */
a          { color: red;   } /* 0,0,0,1 */`,
        },
        {
          title: "Cascade and Inheritance",
          summary: "How conflicting rules are resolved.",
          definition:
            "The cascade is the algorithm the browser uses to pick one value when several rules apply. Inheritance passes some values from parent to child.",
          points: [
            "Cascade order: <b>origin and importance</b> → <b>@layer</b> → <b>specificity</b> → <b>source order</b>.",
            "Inherited by default: text properties like <code>color</code>, <code>font</code>, <code>line-height</code>, <code>visibility</code>.",
            "Not inherited: box properties like <code>margin</code>, <code>padding</code>, <code>border</code>, <code>background</code>, <code>width</code>.",
            "Force it with keywords: <code>inherit</code>, <code>initial</code>, <code>unset</code>, <code>revert</code>.",
          ],
          diagram: `
<div class="dg">
  <div class="dg-steps">
    <div class="dg-step"><b>1. Origin &amp; !important</b><small>user-agent → author → !important</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step"><b>2. Cascade layers</b><small>later @layer wins</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step"><b>3. Specificity</b><small>higher score wins</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step"><b>4. Source order</b><small>last rule wins</small></div>
  </div>
  <p class="dg-cap">The browser moves to the next step only when the previous one is a tie.</p>
</div>`,
          example: `.parent { color: navy; border: 1px solid red; }
/* child text is navy (inherited), but has NO border */

.child-btn { color: inherit; } /* buttons don't inherit color by default */`,
        },
        {
          title: "Pseudo-classes vs Pseudo-elements",
          summary: ":hover vs ::before.",
          definition: "Pseudo-classes select an element in a <b>state</b>; pseudo-elements style a <b>part</b> of an element.",
          points: [
            "Pseudo-class, single colon: <code>:hover</code>, <code>:focus</code>, <code>:nth-child(2)</code>, <code>:not()</code>, <code>:has()</code>.",
            "Pseudo-element, double colon: <code>::before</code>, <code>::after</code>, <code>::first-letter</code>, <code>::placeholder</code>.",
            "<code>::before</code> / <code>::after</code> need <code>content</code> to show; used for icons, badges, overlays.",
            "<code>:has()</code> is the \"parent selector\": style a parent based on its children.",
          ],
          example: `a:hover { text-decoration: underline; }          /* state */
li:nth-child(odd) { background: #f5f5f5; }       /* position */

.required::after { content: ' *'; color: red; }  /* added part */

.card:has(img) { padding: 0; }                   /* parent with an image */`,
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      title: "Layout",
      description: "Display, position, Flexbox, Grid and stacking.",
      items: [
        {
          title: "display: block vs inline vs inline-block",
          summary: "How an element sits in the flow.",
          definition: "<code>display</code> decides whether an element starts a new line and whether it accepts width and height.",
          points: [
            "<b>block</b>: new line, full width, accepts width/height/margin. <code>div</code>, <code>p</code>, <code>h1</code>.",
            "<b>inline</b>: stays in the text line; ignores width/height and top/bottom margin. <code>span</code>, <code>a</code>.",
            "<b>inline-block</b>: stays in the line <i>and</i> accepts width/height. Buttons, badges.",
            "<b>none</b>: removed from layout. <code>visibility: hidden</code> hides it but keeps its space.",
            "<b>flex</b> / <b>grid</b>: the element becomes a layout container for its children.",
          ],
          diagram: `
<div class="dg">
  <div class="dg-row">
    <div class="dg-col"><div class="dg-title">block</div>
      <div class="dg-line">Text <span class="blk">block A</span><span class="blk">block B</span> text</div></div>
    <div class="dg-col"><div class="dg-title">inline</div>
      <div class="dg-line">Some text <span class="inl">inline A</span> and <span class="inl">inline B</span> stay in line.</div></div>
    <div class="dg-col"><div class="dg-title">inline-block</div>
      <div class="dg-line">Text <span class="ib">70×38</span> text <span class="ib">70×38</span></div></div>
  </div>
</div>`,
          example: `span.badge {
  display: inline-block; /* stays inline, but width/padding now work */
  width: 60px;
  padding: 4px 8px;
}`,
        },
        {
          title: "Explain CSS position values",
          summary: "static, relative, absolute, fixed, sticky.",
          definition: "<code>position</code> decides how an element is placed and what <code>top/right/bottom/left</code> are measured from.",
          points: [
            "<b>static</b> (default): normal flow; top/left have no effect.",
            "<b>relative</b>: stays in flow, shifted from its own spot; becomes the anchor for absolute children.",
            "<b>absolute</b>: removed from flow; placed against the nearest <b>positioned</b> ancestor (else the page). Tooltips, badges.",
            "<b>fixed</b>: removed from flow; placed against the viewport, stays on scroll. Fixed headers, chat buttons.",
            "<b>sticky</b>: normal until a scroll threshold, then sticks (<code>top: 0</code>). Table headers, sub-navs.",
          ],
          diagram: `
<div class="dg">
  <div class="dg-row">
    <div class="dg-col"><div class="dg-title">relative parent + absolute child</div>
      <div class="pos-parent">
        <div class="pos-child" style="top:8px; right:8px; background:#fbcfe8; color:#831843;">absolute; top:8px; right:8px</div>
        <span class="pos-tag">position: relative (anchor)</span>
      </div></div>
    <div class="dg-col"><div class="dg-title">relative: moves from its own spot</div>
      <div class="pos-parent" style="padding:10px;">
        <span class="dg-item" style="display:inline-block; opacity:.35;">original spot</span>
        <span class="dg-item alt" style="position:relative; top:22px; left:-60px;">top:22px; left:-60px</span>
        <span class="pos-tag">space of the original spot is kept</span>
      </div></div>
  </div>
  <p class="dg-cap">absolute → nearest ancestor with position ≠ static · fixed → viewport · sticky → its scroll container.</p>
</div>`,
          example: `.card { position: relative; }      /* anchor */
.card .badge {
  position: absolute;
  top: 8px;
  right: 8px;                       /* corner of .card, not the page */
}

.header { position: sticky; top: 0; }  /* sticks when scrolled */`,
        },
        {
          title: "Explain Flexbox",
          summary: "One-dimensional layout: row OR column.",
          definition: "Flexbox lays out children along one axis and handles spacing, alignment and wrapping.",
          points: [
            "<b>Main axis</b> follows <code>flex-direction</code> (row → horizontal); the <b>cross axis</b> is perpendicular.",
            "<code>justify-content</code>: align along the main axis (start, center, space-between…).",
            "<code>align-items</code>: align along the cross axis (stretch, center…).",
            "<code>flex-wrap: wrap</code>: move items to the next line when they don't fit.",
            "<code>gap</code>: space between items without margins.",
            "On items: <code>flex: 1</code> = grow to fill space (<code>flex-grow</code> / <code>flex-shrink</code> / <code>flex-basis</code>).",
          ],
          diagram: `
<div class="dg">
  <div class="axis">main axis (flex-direction: row) →</div>
  <div class="fx-label">justify-content: flex-start</div>
  <div class="fx" style="justify-content:flex-start"><span>1</span><span>2</span><span>3</span></div>
  <div class="fx-label">justify-content: center</div>
  <div class="fx" style="justify-content:center"><span>1</span><span>2</span><span>3</span></div>
  <div class="fx-label">justify-content: space-between</div>
  <div class="fx" style="justify-content:space-between"><span>1</span><span>2</span><span>3</span></div>
  <div class="fx-label">align-items: center (cross axis ↓, container height 70px)</div>
  <div class="fx" style="height:70px; align-items:center"><span>1</span><span style="padding:16px 0">2</span><span>3</span></div>
  <div class="fx-label">item 2 has flex: 1 (grows to fill)</div>
  <div class="fx"><span>1</span><span style="flex:1">2</span><span>3</span></div>
</div>`,
          example: `.navbar {
  display: flex;
  justify-content: space-between; /* logo left, menu right */
  align-items: center;            /* vertically centered */
  gap: 16px;
}
.search { flex: 1; }              /* takes the remaining width */`,
        },
        {
          title: "CSS Grid vs Flexbox",
          summary: "2D vs 1D layout.",
          definition: "Flexbox is one-dimensional (a row <i>or</i> a column); Grid is two-dimensional (rows <i>and</i> columns together).",
          points: [
            "<b>Flexbox</b>: content-first; size comes from items. Use for navbars, toolbars, aligning items in a row.",
            "<b>Grid</b>: layout-first; you define the tracks. Use for page layouts, dashboards, card galleries.",
            "Grid keys: <code>grid-template-columns</code>, <code>grid-template-areas</code>, <code>grid-column: 1 / -1</code>, <code>fr</code> unit.",
            "Responsive grid without media queries: <code>repeat(auto-fill, minmax(200px, 1fr))</code>.",
            "They work together: Grid for the page, Flexbox inside each card.",
          ],
          diagram: `
<div class="dg">
  <div class="dg-row">
    <div class="dg-col"><div class="dg-title">Flexbox (1D): items wrap, columns don't line up</div>
      <div class="fx" style="flex-wrap:wrap">
        <span style="width:70px">A</span><span style="width:40px">B</span><span style="width:90px">C</span>
        <span style="width:50px">D</span><span style="width:80px">E</span></div></div>
    <div class="dg-col"><div class="dg-title">Grid (2D): rows and columns line up</div>
      <div class="gd"><span class="span-all">header (grid-column: 1 / -1)</span>
        <span>A</span><span>B</span><span>C</span><span>D</span><span>E</span><span>F</span></div></div>
  </div>
</div>`,
          example: `.page {
  display: grid;
  grid-template-columns: 240px 1fr;
  grid-template-areas:
    "header header"
    "sidebar main";
}
.header  { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main    { grid-area: main; }

.cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px; }`,
        },
        {
          title: "How do you center a div?",
          summary: "Horizontal and vertical centering.",
          definition: "Pick the method by context: modern layouts use Flexbox or Grid.",
          points: [
            "<b>Flexbox</b>: <code>justify-content: center; align-items: center</code> on the parent.",
            "<b>Grid</b>: <code>place-items: center</code> on the parent (shortest).",
            "<b>Horizontal only</b> (block with a width): <code>margin: 0 auto</code>.",
            "<b>Absolute</b>: <code>top: 50%; left: 50%; transform: translate(-50%, -50%)</code>. Modals.",
            "<b>Text</b>: <code>text-align: center</code>.",
          ],
          diagram: `
<div class="dg">
  <div style="display:grid; place-items:center; height:90px; background:#fff; border:1px solid #e5e7eb; border-radius:6px;">
    <span class="dg-item">place-items: center</span>
  </div>
</div>`,
          example: `/* Flexbox */
.parent { display: flex; justify-content: center; align-items: center; height: 100vh; }

/* Grid */
.parent { display: grid; place-items: center; }

/* Absolute (modal) */
.modal { position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); }`,
        },
        {
          title: "z-index and Stacking Context",
          summary: "Why z-index: 9999 sometimes doesn't work.",
          definition:
            "<code>z-index</code> orders overlapping elements, but only <b>inside the same stacking context</b>. A child can never rise above its parent's context.",
          points: [
            "<code>z-index</code> works on positioned elements (not static) and on flex/grid children.",
            "New stacking context is created by: <code>position</code> + <code>z-index</code>, <code>opacity &lt; 1</code>, <code>transform</code>, <code>filter</code>, <code>position: fixed/sticky</code>, <code>isolation: isolate</code>.",
            "Elements are compared at the level of their contexts first, then within a context.",
            "Fix: raise the <b>parent's</b> z-index, or move the element (modal, dropdown) to the end of <code>body</code>.",
          ],
          diagram: `
<div class="dg">
  <div class="stack">
    <div style="left:12px; top:12px; width:200px; height:90px; background:#bfdbfe; color:#1e3a8a; z-index:1;">
      Parent A · z-index: 1
      <div class="kid" style="left:110px; top:36px; width:160px; background:#fbcfe8; color:#831843; z-index:999;">Child · z-index: 999</div>
    </div>
    <div style="left:170px; top:32px; width:200px; height:80px; background:#fde68a; color:#78350f; z-index:2; opacity:.95;">
      <span style="display:block; text-align:right">Box B · z-index: 2</span>
    </div>
  </div>
  <p class="dg-cap">The child (999) still renders <b>below</b> Box B (2), because its parent A (1) is below B. 999 only counts inside A.</p>
</div>`,
          example: `.parent { position: relative; z-index: 1; }
.parent .dropdown { position: absolute; z-index: 999; } /* capped by .parent */
.sidebar { position: relative; z-index: 2; }            /* covers the dropdown */

/* Fix: raise .parent above .sidebar, or render the dropdown outside it */`,
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      title: "Responsive Design & Units",
      description: "Sizing for every screen.",
      items: [
        {
          title: "px vs em vs rem vs % vs vw/vh",
          summary: "Absolute and relative CSS units.",
          definition: "Use relative units so layouts and text scale with the user's settings and screen.",
          points: [
            "<b>px</b>: fixed size. Borders, shadows.",
            "<b>em</b>: relative to the <b>parent's</b> font-size; compounds when nested. Padding that scales with the text.",
            "<b>rem</b>: relative to the <b>root</b> (<code>html</code>) font-size, 16px by default. Font sizes and spacing.",
            "<b>%</b>: relative to the parent's size. Fluid widths.",
            "<b>vw / vh</b>: 1% of the viewport width / height. Full-screen sections; <code>dvh</code> handles mobile toolbars.",
            "<code>clamp(min, preferred, max)</code>: fluid size with limits, e.g. <code>clamp(1rem, 2.5vw, 2rem)</code>.",
          ],
          diagram: `
<div class="dg">
  <table class="dg-table">
    <tr><th>html 16px → .parent 20px → .child</th><th>Result</th></tr>
    <tr><td><code>.child { font-size: 2em }</code></td><td>2 × 20px (parent) = <b>40px</b></td></tr>
    <tr><td><code>.child { font-size: 2rem }</code></td><td>2 × 16px (root) = <b>32px</b></td></tr>
    <tr><td>3 nested lists with <code>1.2em</code></td><td>16 → 19.2 → 23 → 27.6px (compounds)</td></tr>
  </table>
</div>`,
          example: `html  { font-size: 16px; }
h1    { font-size: clamp(1.5rem, 4vw, 3rem); } /* fluid heading */
.btn  { font-size: 1rem; padding: 0.5em 1em; } /* padding follows the button's text size */
.hero { min-height: 100dvh; }`,
        },
        {
          title: "Responsive design and Media Queries",
          summary: "Mobile-first breakpoints.",
          definition: "Responsive design adapts one layout to every screen using fluid units, flexible layouts and media queries.",
          points: [
            "<b>Mobile-first</b>: write base styles for small screens, then add <code>@media (min-width: …)</code> for bigger ones.",
            "Always include <code>&lt;meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"&gt;</code>.",
            "Common breakpoints: 576, 768, 992, 1200px. Pick them where your content breaks.",
            "<b>Container queries</b> (<code>@container</code>): style a component by its parent's width, not the screen.",
            "Responsive images: <code>max-width: 100%</code>, <code>srcset</code>, <code>&lt;picture&gt;</code>.",
          ],
          diagram: `
<div class="dg">
  <div class="bp">
    <div style="background:#60a5fa">base (mobile)<br>1 column</div>
    <div style="background:#3b82f6">≥ 768px<br>2 columns</div>
    <div style="background:#2563eb">≥ 992px<br>3 columns</div>
    <div style="background:#1d4ed8">≥ 1200px<br>4 columns</div>
  </div>
  <div class="bp-scale"><span>0</span><span>768</span><span>992</span><span>1200px →</span></div>
  <p class="dg-cap">Mobile-first: each min-width query adds styles on top of the smaller screen's.</p>
</div>`,
          example: `.grid { display: grid; grid-template-columns: 1fr; }        /* mobile */

@media (min-width: 768px)  { .grid { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1200px) { .grid { grid-template-columns: repeat(4, 1fr); } }

/* Container query */
.card-wrap { container-type: inline-size; }
@container (min-width: 400px) { .card { display: flex; } }`,
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      title: "SCSS (Sass)",
      description: "The CSS preprocessor used in most Angular projects.",
      items: [
        {
          title: "What is SCSS and why use it?",
          summary: "CSS preprocessor compiled to plain CSS.",
          definition: "SCSS is a superset of CSS: every CSS file is valid SCSS. It adds programming features and is compiled to plain CSS at build time.",
          points: [
            "<b>Variables</b>: <code>$primary: #2563eb;</code>",
            "<b>Nesting</b>: write child selectors inside the parent.",
            "<b>Mixins</b>: reusable blocks of styles with parameters.",
            "<b>@extend / placeholders</b>: share a set of rules between selectors.",
            "<b>Modules</b>: split into partials (<code>_file.scss</code>) and load with <code>@use</code>.",
            "<b>Functions, maths, loops, conditions</b>: <code>@function</code>, <code>@each</code>, <code>@if</code>.",
            "Browsers can't read SCSS; Angular CLI / Sass compiles it to CSS.",
          ],
          diagram: `
<div class="dg">
  <div class="dg-steps">
    <div class="dg-step"><b>styles.scss</b><small>variables, nesting, mixins</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step"><b>Sass compiler</b><small>ng build / sass CLI</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step"><b>styles.css</b><small>plain CSS the browser reads</small></div>
  </div>
</div>`,
        },
        {
          title: "SCSS variables vs CSS custom properties",
          summary: "$var (compile time) vs --var (runtime).",
          definition: "SCSS variables are replaced at build time; CSS variables live in the browser and can change at runtime.",
          points: [
            "<code>$primary</code>: compile time; gone after build; can't change with JS or media queries.",
            "<code>--primary</code>: runtime; read with <code>var(--primary)</code>; inherited down the DOM.",
            "CSS variables can be changed by JS, media queries, or a parent class. Theming, dark mode.",
            "SCSS variables suit build-time values: breakpoints, maths, values used in loops.",
            "Common combo: SCSS map for design tokens → output as CSS variables.",
          ],
          compile: {
            title: "What each becomes after build",
            from: "SCSS",
            to: "Compiled CSS",
            input: `$primary: #2563eb;

:root { --primary: #2563eb; }
.dark { --primary: #93c5fd; }

.btn-a { color: $primary; }
.btn-b { color: var(--primary); }`,
            output: `:root { --primary: #2563eb; }
.dark { --primary: #93c5fd; }

.btn-a { color: #2563eb; }      /* fixed forever */
.btn-b { color: var(--primary); } /* changes under .dark */`,
          },
          example: `// switch theme at runtime (only works with CSS variables)
document.body.classList.toggle('dark');`,
        },
        {
          title: "Nesting and the & parent selector",
          summary: "Write child selectors inside the parent.",
          definition: "Nesting mirrors the HTML structure; <code>&amp;</code> refers to the parent selector.",
          points: [
            "<code>&amp;:hover</code> → <code>.btn:hover</code> (states).",
            "<code>&amp;--primary</code> → <code>.btn--primary</code> (BEM modifiers).",
            "<code>&amp;__icon</code> → <code>.btn__icon</code> (BEM elements).",
            "<code>.dark &amp;</code> → <code>.dark .btn</code> (context from outside).",
            "Keep nesting to 3 levels or fewer: deep nesting creates long, high-specificity selectors.",
          ],
          compile: {
            from: "SCSS",
            to: "Compiled CSS",
            input: `.btn {
  padding: 8px 16px;

  &:hover { opacity: 0.9; }
  &--primary { background: blue; }
  &__icon { margin-right: 4px; }
  .dark & { color: white; }
}`,
            output: `.btn { padding: 8px 16px; }
.btn:hover { opacity: 0.9; }
.btn--primary { background: blue; }
.btn__icon { margin-right: 4px; }
.dark .btn { color: white; }`,
          },
        },
        {
          title: "Mixin vs @extend vs Placeholder",
          summary: "Three ways to reuse styles.",
          definition: "All three reuse styles, but they produce different CSS output.",
          points: [
            "<b>@mixin / @include</b>: copies the styles into each selector; accepts <b>parameters</b>. Media query helpers, flex-center.",
            "<b>@extend</b>: groups selectors together so they share one rule; no parameters; can create unexpected selectors.",
            "<b>%placeholder</b>: a rule that's only output when extended. Safe base for <code>@extend</code>.",
            "Rule of thumb: need parameters → mixin. Same static styles shared → placeholder + extend.",
            "<code>@extend</code> doesn't work across <code>@media</code> blocks.",
          ],
          compile: {
            from: "SCSS",
            to: "Compiled CSS",
            input: `@mixin flex-center($dir: row) {
  display: flex;
  flex-direction: $dir;
  align-items: center;
}
%card-base { border-radius: 8px; padding: 16px; }

.hero  { @include flex-center(column); }
.modal { @extend %card-base; }
.tile  { @extend %card-base; }`,
            output: `.hero {
  display: flex;
  flex-direction: column;
  align-items: center;
}
/* selectors grouped, rule written once */
.modal, .tile { border-radius: 8px; padding: 16px; }`,
          },
          example: `// Typical media query mixin
@mixin tablet { @media (min-width: 768px) { @content; } }

.sidebar {
  display: none;
  @include tablet { display: block; }
}`,
        },
        {
          title: "@use vs @import, partials and @forward",
          summary: "The Sass module system.",
          definition: "<code>@use</code> is the modern way to load another SCSS file; <code>@import</code> is deprecated.",
          points: [
            "<b>Partial</b>: file starting with <code>_</code> (<code>_variables.scss</code>); not compiled alone, only loaded.",
            "<b>@use</b>: loads a file once, with a <b>namespace</b>: <code>variables.$primary</code>. No global name clashes.",
            "<b>@forward</b>: re-exports files so one index file can share many partials.",
            "<b>@import</b> (deprecated): everything global, and the same file can be output several times.",
            "<code>@use 'x' as *</code> drops the namespace; <code>@use 'x' with ($primary: red)</code> configures defaults.",
          ],
          diagram: `
<div class="dg">
  <div class="dg-steps">
    <div class="dg-step"><b>_colors.scss</b><small>$primary</small></div>
    <div class="dg-step"><b>_mixins.scss</b><small>@mixin tablet</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step"><b>_index.scss</b><small>@forward 'colors';<br>@forward 'mixins';</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step"><b>button.component.scss</b><small>@use 'styles' as s;<br>color: s.$primary;</small></div>
  </div>
</div>`,
          example: `// styles/_colors.scss
$primary: #2563eb !default;

// styles/_index.scss
@forward 'colors';
@forward 'mixins';

// button.component.scss
@use 'styles' as s;
.btn { background: s.$primary; }`,
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      title: "Architecture & Performance",
      description: "Naming, Angular styling and fast rendering.",
      items: [
        {
          title: "What is BEM?",
          summary: "Block__Element--Modifier naming.",
          definition: "BEM is a class-naming convention that keeps CSS predictable, flat and reusable.",
          points: [
            "<b>Block</b>: standalone component. <code>.card</code>",
            "<b>Element</b>: part of a block, joined with <code>__</code>. <code>.card__title</code>",
            "<b>Modifier</b>: variant or state, joined with <code>--</code>. <code>.card--featured</code>",
            "All selectors are single classes: low, equal specificity and easy overrides.",
            "Pairs well with SCSS <code>&amp;__</code> and <code>&amp;--</code> nesting.",
          ],
          diagram: `
<div class="dg">
  <div class="dg-row">
    <div class="bem-card">
      <span class="bem-tag">.card</span>
      <div><span class="bem-tag">.card__title</span></div>
      <div class="bem-title">Angular Course</div>
      <div><span class="bem-tag">.card__btn</span></div>
      <span class="bem-btn">Enroll</span>
    </div>
    <div class="bem-card featured">
      <span class="bem-tag">.card.card--featured</span>
      <div class="bem-title">Featured Course</div>
      <span class="bem-btn">Enroll</span>
    </div>
  </div>
</div>`,
          example: `<div class="card card--featured">
  <h3 class="card__title">Angular Course</h3>
  <button class="card__btn">Enroll</button>
</div>

.card { border: 2px solid blue;
  &__title { font-weight: 700; }
  &--featured { border-color: orange; }
}`,
        },
        {
          title: "Angular View Encapsulation, :host and ::ng-deep",
          summary: "How component styles stay scoped.",
          definition: "Angular scopes a component's CSS to that component by adding unique attributes, so styles don't leak out.",
          points: [
            "<b>Emulated</b> (default): adds <code>_ngcontent-xxx</code> attributes to scope styles.",
            "<b>None</b>: styles become global.",
            "<b>ShadowDom</b>: uses the browser's real Shadow DOM.",
            "<code>:host</code>: styles the component's own host element; <code>:host(.active)</code> for host states.",
            "<code>::ng-deep</code>: pierces into child components (deprecated). Prefer global styles or CSS variables.",
            "Global styles go in <code>styles.scss</code>.",
          ],
          compile: {
            title: "What Angular renders (Emulated)",
            from: "user.component.scss",
            to: "Rendered CSS in the browser",
            input: `:host { display: block; }
.title { color: navy; }
:host ::ng-deep .mat-button { padding: 0; }`,
            output: `[_nghost-abc] { display: block; }
.title[_ngcontent-abc] { color: navy; }
[_nghost-abc] .mat-button { padding: 0; }`,
          },
          example: `@Component({
  selector: 'app-user',
  styleUrl: './user.component.scss',
  encapsulation: ViewEncapsulation.Emulated, // default
})
export class UserComponent {}`,
        },
        {
          title: "Reflow, Repaint and CSS Performance",
          summary: "Why transform beats top/left in animations.",
          definition: "Changing CSS can make the browser redo layout (reflow), redraw pixels (repaint) or just recomposite layers. The less work, the smoother.",
          points: [
            "<b>Reflow / layout</b>: geometry changes: <code>width</code>, <code>height</code>, <code>top</code>, <code>margin</code>, font size. Most expensive.",
            "<b>Repaint</b>: visual-only changes: <code>color</code>, <code>background</code>, <code>box-shadow</code>.",
            "<b>Composite only</b>: <code>transform</code> and <code>opacity</code>. Runs on the GPU; best for animation.",
            "Animate <code>transform: translateX()</code> instead of <code>left</code>.",
            "Avoid layout thrashing: don't read <code>offsetHeight</code> and write styles in the same loop.",
            "Other tips: <code>will-change</code> sparingly, <code>contain</code>, avoid huge DOM trees and deep selectors.",
          ],
          diagram: `
<div class="dg">
  <div class="dg-steps">
    <div class="dg-step"><b>Style</b><small>match CSS rules</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step" style="border-top-color:#dc2626"><b>Layout</b><small>width, top, margin<br>(reflow)</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step" style="border-top-color:#d97706"><b>Paint</b><small>color, background<br>(repaint)</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step" style="border-top-color:#16a34a"><b>Composite</b><small>transform, opacity<br>(cheapest)</small></div>
  </div>
  <p class="dg-cap">A change starts the pipeline at its step and runs every step after it. Changing width redoes all three; transform only composites.</p>
</div>`,
          example: `/* Slow: triggers layout every frame */
.box { transition: left 0.3s; }
.box.open { left: 200px; }

/* Fast: compositor only */
.box { transition: transform 0.3s; }
.box.open { transform: translateX(200px); }`,
        },
      ],
    },
  ],
});
