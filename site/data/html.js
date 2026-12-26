// HTML / HTML5 tab.
// Item fields: title, summary, definition, points, diagram, compile, example.
(window.QB_SECTIONS = window.QB_SECTIONS || []).push({
  id: "html",
  label: "HTML5",
  description: "Most important HTML and HTML5 interview questions with examples.",
  groups: [
    // ------------------------------------------------------------------
    {
      title: "HTML Fundamentals",
      description: "Structure, semantics, meta tags, attributes and forms.",
      items: [
        {
          title: "Basic structure and DOCTYPE",
          summary: "Skeleton of every HTML page.",
          definition:
            "HTML (HyperText Markup Language) describes the structure of a web page. <code>&lt;!DOCTYPE html&gt;</code> tells the browser to use HTML5 <b>standards mode</b>.",
          points: [
            "<code>&lt;!DOCTYPE html&gt;</code>: must be first; without it the browser uses old <b>quirks mode</b>.",
            "<code>&lt;html lang=\"en\"&gt;</code>: root element; <code>lang</code> helps screen readers and SEO.",
            "<code>&lt;head&gt;</code>: metadata, title, CSS links. Not shown on the page.",
            "<code>&lt;body&gt;</code>: everything visible.",
            "<b>Void elements</b> have no closing tag: <code>&lt;img&gt;</code>, <code>&lt;br&gt;</code>, <code>&lt;input&gt;</code>, <code>&lt;meta&gt;</code>, <code>&lt;link&gt;</code>.",
          ],
          example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Page</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <h1>Hello</h1>
  <script src="app.js" defer></script>
</body>
</html>`,
        },
        {
          title: "What is Semantic HTML?",
          summary: "Tags that describe their meaning.",
          definition:
            "Semantic elements describe <b>what</b> the content is, not how it looks. <code>&lt;nav&gt;</code> says \"navigation\"; <code>&lt;div&gt;</code> says nothing.",
          points: [
            "<code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code> (one per page), <code>&lt;aside&gt;</code>, <code>&lt;footer&gt;</code>: page layout.",
            "<code>&lt;article&gt;</code>: self-contained content (blog post, card); <code>&lt;section&gt;</code>: themed group with a heading.",
            "Others: <code>&lt;figure&gt;</code>/<code>&lt;figcaption&gt;</code>, <code>&lt;time&gt;</code>, <code>&lt;mark&gt;</code>, <code>&lt;details&gt;</code>/<code>&lt;summary&gt;</code>.",
            "Benefits: <b>accessibility</b> (screen readers jump to regions), <b>SEO</b>, readable code.",
            "Use <code>&lt;div&gt;</code> / <code>&lt;span&gt;</code> only for styling hooks with no meaning.",
          ],
          diagram: `
<div class="dg">
  <div class="sem">
    <div class="s-header">&lt;header&gt; logo, title</div>
    <div class="s-nav">&lt;nav&gt; Home · Courses · Contact</div>
    <div class="s-main">&lt;main&gt;
      <div class="s-inner">&lt;article&gt; blog post
        <div class="s-inner" style="background:#f0fdf4">&lt;section&gt; chapter</div>
      </div>
    </div>
    <div class="s-aside">&lt;aside&gt;<br>related links</div>
    <div class="s-footer">&lt;footer&gt; copyright, links</div>
  </div>
</div>`,
          example: `<!-- Non-semantic -->
<div class="header">...</div>
<div class="nav">...</div>

<!-- Semantic -->
<header>...</header>
<nav aria-label="Main">...</nav>
<main>
  <article>
    <h2>Angular Signals</h2>
    <time datetime="2026-12-20">20 Dec 2026</time>
    <p>...</p>
  </article>
</main>
<footer>...</footer>`,
        },
        {
          title: "Important meta tags",
          summary: "charset, viewport, description, Open Graph.",
          definition: "<code>&lt;meta&gt;</code> tags in the <code>&lt;head&gt;</code> give the browser, search engines and social sites information about the page.",
          points: [
            "<code>charset=\"UTF-8\"</code>: text encoding; supports all languages and emoji.",
            "<code>viewport</code>: makes the page fit mobile screens. <b>Required</b> for responsive design.",
            "<code>description</code>: summary shown in search results (SEO).",
            "<b>Open Graph</b> (<code>og:title</code>, <code>og:image</code>): preview card when shared on WhatsApp, LinkedIn.",
            "<code>robots</code>: tell crawlers to index or not; <code>http-equiv</code> for headers like CSP.",
          ],
          example: `<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="Angular interview questions with examples">
<meta name="robots" content="index, follow">

<meta property="og:title" content="Dev Question Bank">
<meta property="og:image" content="https://example.com/preview.png">`,
        },
        {
          title: "id vs class, and data-* attributes",
          summary: "Identifying and tagging elements.",
          definition: "<code>id</code> identifies one unique element; <code>class</code> groups many; <code>data-*</code> stores custom data on an element.",
          points: [
            "<b>id</b>: unique per page; used for anchors (<code>#section</code>), <code>&lt;label for&gt;</code>, <code>getElementById</code>. High CSS specificity.",
            "<b>class</b>: reusable, many per element; main hook for CSS styling.",
            "<b>data-*</b>: custom attributes (<code>data-user-id</code>); read in JS via <code>element.dataset.userId</code>.",
            "Don't use <code>id</code> for styling; prefer classes.",
          ],
          example: `<section id="pricing">...</section>
<a href="#pricing">Go to pricing</a>

<button class="btn btn-primary" data-product-id="42" data-action="buy">Buy</button>

<script>
  const btn = document.querySelector('[data-action="buy"]');
  btn.dataset.productId;   // "42" (data-product-id → productId)
</script>`,
        },
        {
          title: "HTML5 forms: input types and validation",
          summary: "Built-in inputs and validation without JS.",
          definition: "HTML5 added new input types and validation attributes, so the browser shows the right keyboard/picker and checks values itself.",
          points: [
            "Input types: <code>email</code>, <code>tel</code>, <code>url</code>, <code>number</code>, <code>range</code>, <code>date</code>, <code>time</code>, <code>color</code>, <code>search</code>.",
            "Validation: <code>required</code>, <code>minlength</code>/<code>maxlength</code>, <code>min</code>/<code>max</code>, <code>pattern</code>, <code>step</code>.",
            "<code>&lt;label for&gt;</code> linked to the input id: clickable label + accessibility.",
            "Other helpers: <code>placeholder</code>, <code>autocomplete</code>, <code>&lt;datalist&gt;</code>, <code>novalidate</code> on the form.",
            "Always validate on the <b>server</b> too; client validation can be bypassed.",
          ],
          diagram: `
<div class="dg">
  <div class="form-demo">
    <label>type="email" <input type="email" placeholder="a@b.com"></label>
    <label>type="date" <input type="date"></label>
    <label>type="color" <input type="color" value="#2563eb"></label>
    <label>type="range" <input type="range" min="0" max="10"></label>
    <label>type="number" min=1 max=5 <input type="number" min="1" max="5" placeholder="1–5"></label>
    <label>pattern="[0-9]{6}" <input pattern="[0-9]{6}" placeholder="PIN code"></label>
  </div>
  <p class="dg-cap">Live demo: try typing an invalid email or PIN; the border turns red (<code>:invalid</code>).</p>
</div>`,
          example: `<form>
  <label for="email">Email</label>
  <input id="email" type="email" name="email" required>

  <label for="pin">PIN code</label>
  <input id="pin" name="pin" pattern="[0-9]{6}" title="6 digits" required>

  <input type="number" name="qty" min="1" max="10" step="1">

  <button type="submit">Save</button>
</form>`,
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      title: "HTML5 Features",
      description: "New elements and browser APIs added in HTML5.",
      items: [
        {
          title: "What's new in HTML5?",
          summary: "Key features added in HTML5.",
          definition: "HTML5 is the current HTML standard. It added semantics, multimedia, graphics, better forms and JavaScript APIs, without plugins like Flash.",
          points: [
            "<b>Simple DOCTYPE</b>: <code>&lt;!DOCTYPE html&gt;</code>.",
            "<b>Semantic tags</b>: header, nav, main, article, section, aside, footer.",
            "<b>Media</b>: native <code>&lt;audio&gt;</code> and <code>&lt;video&gt;</code>.",
            "<b>Graphics</b>: <code>&lt;canvas&gt;</code> and inline <code>&lt;svg&gt;</code>.",
            "<b>Forms</b>: new input types and validation.",
            "<b>Storage</b>: localStorage, sessionStorage, IndexedDB.",
            "<b>APIs</b>: Geolocation, Web Workers, Drag &amp; Drop, History, WebSocket.",
            "<b>Custom data</b>: <code>data-*</code> attributes.",
          ],
        },
        {
          title: "localStorage vs sessionStorage vs Cookies",
          summary: "Client-side storage options.",
          definition: "All three store data in the browser, but differ in lifetime, size and whether they go to the server.",
          points: [
            "<b>localStorage</b>: ~5–10 MB, stays until cleared, shared across tabs. User preferences, theme.",
            "<b>sessionStorage</b>: ~5 MB, cleared when the <b>tab</b> closes, per tab. Multi-step form data.",
            "<b>Cookies</b>: ~4 KB, has an expiry, <b>sent to the server with every request</b>. Sessions, auth.",
            "Storage APIs hold strings only: use <code>JSON.stringify</code> / <code>JSON.parse</code>.",
            "Security: JS can read localStorage (XSS risk); for auth tokens prefer <code>HttpOnly; Secure; SameSite</code> cookies.",
            "Large or structured data: <b>IndexedDB</b>.",
          ],
          diagram: `
<div class="dg">
  <table class="dg-table">
    <tr><th></th><th>localStorage</th><th>sessionStorage</th><th>Cookies</th></tr>
    <tr><td><b>Size</b></td><td>~5–10 MB</td><td>~5 MB</td><td>~4 KB</td></tr>
    <tr><td><b>Lifetime</b></td><td>until cleared</td><td>until tab closes</td><td>until expiry date</td></tr>
    <tr><td><b>Scope</b></td><td>all tabs, same origin</td><td>one tab</td><td>all tabs, domain/path</td></tr>
    <tr><td><b>Sent to server</b></td><td>no</td><td>no</td><td><b>yes, every request</b></td></tr>
    <tr><td><b>JS access</b></td><td>yes</td><td>yes</td><td>yes, unless HttpOnly</td></tr>
  </table>
</div>`,
          example: `localStorage.setItem('theme', 'dark');
localStorage.getItem('theme');          // 'dark'
localStorage.removeItem('theme');

sessionStorage.setItem('step', '2');

// Objects must be stringified
localStorage.setItem('user', JSON.stringify({ id: 1, name: 'Pradip' }));
const user = JSON.parse(localStorage.getItem('user') ?? 'null');

document.cookie = 'lang=en; max-age=86400; path=/; Secure; SameSite=Lax';`,
        },
        {
          title: "script: normal vs async vs defer",
          summary: "How scripts block HTML parsing.",
          definition: "A normal <code>&lt;script&gt;</code> stops HTML parsing while it downloads and runs. <code>async</code> and <code>defer</code> download in parallel.",
          points: [
            "<b>Normal</b>: parsing pauses to fetch and run the script. Slows the page.",
            "<b>async</b>: fetches in parallel, runs <b>as soon as it arrives</b> (pauses parsing then); order not guaranteed. Independent scripts: analytics, ads.",
            "<b>defer</b>: fetches in parallel, runs <b>after HTML is parsed</b>, in order, before <code>DOMContentLoaded</code>. Your app scripts.",
            "<code>type=\"module\"</code> scripts are deferred by default.",
            "Old trick: put scripts at the end of <code>&lt;body&gt;</code>; <code>defer</code> in <code>&lt;head&gt;</code> is better.",
          ],
          diagram: `
<div class="dg">
  <div class="tl">
    <span class="tl-label">&lt;script&gt;</span>
    <div class="tl-bar"><span class="tl-parse" style="width:25%"></span><span class="tl-fetch" style="width:25%"></span><span class="tl-exec" style="width:15%"></span><span class="tl-parse" style="width:35%"></span></div>
    <span class="tl-label">async</span>
    <div class="tl-bar"><span class="tl-parse" style="width:45%"></span><span class="tl-exec" style="width:15%"></span><span class="tl-parse" style="width:40%"></span></div>
    <span class="tl-label"></span>
    <div class="tl-bar" style="height:10px; border:0; background:none"><span style="width:25%"></span><span class="tl-fetch" style="width:20%"></span></div>
    <span class="tl-label">defer</span>
    <div class="tl-bar"><span class="tl-parse" style="width:85%"></span><span class="tl-exec" style="width:15%"></span></div>
    <span class="tl-label"></span>
    <div class="tl-bar" style="height:10px; border:0; background:none"><span style="width:25%"></span><span class="tl-fetch" style="width:20%"></span></div>
  </div>
  <div class="tl-legend">
    <span><i class="tl-parse"></i>HTML parsing</span>
    <span><i class="tl-fetch"></i>script download</span>
    <span><i class="tl-exec"></i>script execution</span>
  </div>
  <p class="dg-cap">Thin blue bar = download happening in parallel with parsing. Normal script blocks parsing for both download and execution.</p>
</div>`,
          example: `<head>
  <script src="analytics.js" async></script>  <!-- independent, any order -->
  <script src="vendor.js" defer></script>     <!-- runs 1st after parsing -->
  <script src="app.js" defer></script>        <!-- runs 2nd, can use vendor -->
  <script type="module" src="main.js"></script> <!-- deferred by default -->
</head>`,
        },
        {
          title: "Canvas vs SVG",
          summary: "Pixel drawing vs vector shapes.",
          definition: "Both draw graphics. <code>&lt;canvas&gt;</code> paints pixels with JavaScript; <code>&lt;svg&gt;</code> describes vector shapes as DOM elements.",
          points: [
            "<b>Canvas</b>: raster (pixels), drawn by JS, no DOM per shape; fast for thousands of objects. Games, charts with lots of data, image editing.",
            "<b>SVG</b>: vector, each shape is a DOM node; scales without blur; styleable with CSS; supports events per shape. Icons, logos, simple charts, maps.",
            "Canvas blurs when zoomed; SVG stays sharp.",
            "SVG gets slow with very many nodes; canvas has no built-in accessibility.",
          ],
          diagram: `
<div class="dg">
  <div class="dg-row">
    <div class="dg-col"><div class="dg-title">SVG: shapes in the DOM</div>
      <svg width="160" height="80" viewBox="0 0 160 80" style="background:#fff;border:1px solid #e5e7eb;border-radius:6px">
        <circle cx="40" cy="40" r="26" fill="#93c5fd"/>
        <rect x="80" y="16" width="56" height="48" rx="6" fill="#fde68a"/>
      </svg></div>
    <div class="dg-col"><div class="dg-title">When to use</div>
      <table class="dg-table">
        <tr><th>Canvas</th><th>SVG</th></tr>
        <tr><td>games, heavy charts</td><td>icons, logos</td></tr>
        <tr><td>pixels, JS API</td><td>vectors, DOM + CSS</td></tr>
      </table></div>
  </div>
</div>`,
          example: `<!-- SVG -->
<svg width="100" height="100">
  <circle cx="50" cy="50" r="40" fill="steelblue" />
</svg>

<!-- Canvas -->
<canvas id="c" width="100" height="100"></canvas>
<script>
  const ctx = document.getElementById('c').getContext('2d');
  ctx.fillStyle = 'steelblue';
  ctx.beginPath();
  ctx.arc(50, 50, 40, 0, Math.PI * 2);
  ctx.fill();
</script>`,
        },
        {
          title: "Audio, Video and Responsive Images",
          summary: "&lt;video&gt;, &lt;audio&gt;, srcset, &lt;picture&gt;.",
          definition: "HTML5 plays media natively and lets the browser pick the best image for the screen.",
          points: [
            "<code>&lt;video&gt;</code> / <code>&lt;audio&gt;</code>: attributes <code>controls</code>, <code>autoplay</code> (needs <code>muted</code>), <code>loop</code>, <code>poster</code>; multiple <code>&lt;source&gt;</code> formats as fallback.",
            "<code>srcset</code> + <code>sizes</code>: same image in several sizes; the browser picks by screen width and pixel density.",
            "<code>&lt;picture&gt;</code>: different images or formats (WebP/AVIF) per condition (art direction).",
            "Always set <code>alt</code>, <code>width</code> and <code>height</code> on images to avoid layout shift.",
          ],
          example: `<video controls muted poster="thumb.jpg" width="640">
  <source src="intro.webm" type="video/webm">
  <source src="intro.mp4" type="video/mp4">
  Your browser does not support video.
</video>

<img src="hero-800.jpg"
     srcset="hero-400.jpg 400w, hero-800.jpg 800w, hero-1600.jpg 1600w"
     sizes="(max-width: 600px) 100vw, 50vw"
     alt="Team working" width="800" height="450">

<picture>
  <source srcset="hero.avif" type="image/avif">
  <source srcset="hero.webp" type="image/webp">
  <img src="hero.jpg" alt="Team working">
</picture>`,
        },
        {
          title: "HTML5 APIs: Web Workers, Geolocation and more",
          summary: "Browser features available to JavaScript.",
          definition: "HTML5 introduced JavaScript APIs that give web apps capabilities that once needed plugins or native apps.",
          points: [
            "<b>Web Workers</b>: run heavy JS on a background thread so the UI doesn't freeze; talk via <code>postMessage</code>; no DOM access.",
            "<b>Geolocation</b>: user's location (with permission). Maps, nearby stores.",
            "<b>History API</b>: <code>pushState</code> changes the URL without reload. How Angular Router works.",
            "<b>Drag and Drop</b>: <code>draggable=\"true\"</code> and drag events.",
            "<b>WebSocket</b>: two-way real-time connection. Chat, live updates.",
            "<b>Service Worker</b>: offline cache and push notifications (PWA).",
          ],
          example: `// Web Worker
// worker.js
self.onmessage = e => self.postMessage(e.data * 2);
// main.js
const worker = new Worker('worker.js');
worker.onmessage = e => console.log('result', e.data);  // 42
worker.postMessage(21);

// Geolocation
navigator.geolocation.getCurrentPosition(
  pos => console.log(pos.coords.latitude, pos.coords.longitude),
  err => console.error(err.message)
);

// History API
history.pushState({ page: 2 }, '', '/users?page=2');`,
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      title: "Accessibility & Performance",
      description: "Making pages usable for everyone, and fast.",
      items: [
        {
          title: "Accessibility (a11y) and ARIA",
          summary: "Usable by keyboard and screen reader.",
          definition: "Accessibility means people with disabilities can use the site with screen readers, keyboard only or zoom. Native semantic HTML gives most of it for free.",
          points: [
            "<b>alt</b> text on images; <code>alt=\"\"</code> for decorative ones.",
            "<b>Labels</b> for every input (<code>&lt;label for&gt;</code>).",
            "Use real <code>&lt;button&gt;</code> and <code>&lt;a&gt;</code>, not clickable <code>&lt;div&gt;</code>s; they work with the keyboard.",
            "Logical heading order <code>h1 → h2 → h3</code>; one <code>h1</code> per page.",
            "<b>ARIA</b> adds meaning when HTML can't: <code>aria-label</code>, <code>aria-expanded</code>, <code>aria-hidden</code>, <code>role</code>, <code>aria-live</code>.",
            "First rule of ARIA: don't use ARIA if a native element does the job.",
            "Keyboard focus visible (<code>:focus-visible</code>), good colour contrast (WCAG 4.5:1).",
          ],
          example: `<img src="chart.png" alt="Sales grew 20% in Q3">

<label for="search">Search</label>
<input id="search" type="search">

<!-- icon-only button needs a name -->
<button aria-label="Close dialog">✕</button>

<!-- accordion state -->
<button aria-expanded="false" aria-controls="faq1">What is HTML?</button>
<div id="faq1" hidden>...</div>

<!-- announce updates -->
<div aria-live="polite">3 items added to cart</div>`,
        },
        {
          title: "How does the browser render HTML?",
          summary: "Critical Rendering Path.",
          definition: "The steps the browser takes to turn HTML, CSS and JS into pixels. Shortening this path makes the first paint faster.",
          points: [
            "<b>1. DOM</b>: parse HTML into a tree of nodes.",
            "<b>2. CSSOM</b>: parse CSS into a style tree. CSS is <b>render-blocking</b>.",
            "<b>3. Render tree</b>: DOM + CSSOM, only visible elements (<code>display:none</code> skipped).",
            "<b>4. Layout</b>: calculate size and position of each element.",
            "<b>5. Paint &amp; Composite</b>: draw pixels and combine layers.",
            "Speed up: small critical CSS, <code>defer</code> scripts, fewer blocking resources, lazy load below-the-fold content.",
          ],
          diagram: `
<div class="dg">
  <div class="dg-steps">
    <div class="dg-step"><b>HTML → DOM</b></div>
    <div class="dg-step"><b>CSS → CSSOM</b><small>render-blocking</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step"><b>Render tree</b><small>visible nodes + styles</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step"><b>Layout</b><small>size &amp; position</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step prod"><b>Paint → Composite</b><small>pixels on screen</small></div>
  </div>
  <p class="dg-cap">A normal &lt;script&gt; pauses DOM building; that's why defer matters.</p>
</div>`,
        },
        {
          title: "Lazy loading and resource hints",
          summary: "loading=lazy, preload, prefetch, preconnect.",
          definition: "Tell the browser what to load later and what to load early, so important content appears faster.",
          points: [
            "<code>loading=\"lazy\"</code> on <code>&lt;img&gt;</code> / <code>&lt;iframe&gt;</code>: load only when near the viewport. Below-the-fold images.",
            "<code>rel=\"preload\"</code>: fetch a resource needed <b>now</b>, early. Hero image, main font.",
            "<code>rel=\"prefetch\"</code>: low-priority fetch for the <b>next</b> page.",
            "<code>rel=\"preconnect\"</code>: open the connection to another domain early. API or CDN.",
            "<code>fetchpriority=\"high\"</code>: mark the main (LCP) image as important.",
            "Don't lazy-load the image visible at the top of the page; it delays it.",
          ],
          example: `<head>
  <link rel="preconnect" href="https://api.example.com">
  <link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="prefetch" href="/dashboard.js">
</head>

<img src="hero.jpg" fetchpriority="high" alt="Hero">         <!-- above the fold -->
<img src="gallery-1.jpg" loading="lazy" alt="Gallery photo"> <!-- below the fold -->
<iframe src="https://maps.example.com" loading="lazy"></iframe>`,
        },
      ],
    },
  ],
});
