// Performance tab.
// Group fields: title, description, diagram (always-visible), items.
// Item fields: title, summary, definition, points, diagram, compile, example.
(window.QB_SECTIONS = window.QB_SECTIONS || []).push({
  id: "performance",
  label: "Performance",
  description: "How to measure and optimize web / Angular application performance.",
  groups: [
    // ------------------------------------------------------------------
    {
      title: "Measure first",
      description: "Overall approach for revision. Never optimize blindly: measure, fix the biggest bottleneck, measure again.",
      diagram: `
<div class="dg">
  <div class="dg-steps">
    <div class="dg-step"><b>1. Measure</b><small>Lighthouse, Web Vitals, DevTools</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step"><b>2. Load faster</b><small>smaller bundles, lazy load, images, caching, CDN</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step"><b>3. Render faster</b><small>OnPush, signals, track, virtual scroll</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step"><b>4. Data faster</b><small>fewer / cached API calls, DB indexes</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step prod"><b>5. Monitor</b><small>budgets, RUM, alerts</small></div>
  </div>
  <p class="dg-cap">Short interview answer: "Measure with Lighthouse and DevTools, reduce bundle with lazy loading, use OnPush and signals, optimize images and API calls, then monitor Core Web Vitals."</p>
</div>`,
      items: [
        {
          title: "Core Web Vitals: LCP, INP, CLS",
          summary: "Google's user-experience metrics.",
          definition: "Core Web Vitals measure how fast a page loads, how quickly it responds, and how stable it looks. They affect UX and SEO.",
          points: [
            "<b>LCP</b> (Largest Contentful Paint): time until the main content shows. Good ≤ <b>2.5 s</b>. Fix: optimize hero image, server response, render-blocking CSS/JS.",
            "<b>INP</b> (Interaction to Next Paint): delay between a click/tap and the screen updating. Good ≤ <b>200 ms</b>. Fix: less JS on the main thread, break long tasks.",
            "<b>CLS</b> (Cumulative Layout Shift): how much content jumps while loading. Good ≤ <b>0.1</b>. Fix: set image width/height, reserve space for ads/banners.",
            "Others: <b>TTFB</b> (server response), <b>FCP</b> (first content painted), <b>TBT</b> (blocking time in lab tests).",
          ],
          diagram: `
<div class="dg">
  <table class="dg-table">
    <tr><th>Metric</th><th>Measures</th><th style="color:#16a34a">Good</th><th style="color:#d97706">Needs work</th><th style="color:#dc2626">Poor</th></tr>
    <tr><td><b>LCP</b></td><td>loading</td><td>≤ 2.5 s</td><td>2.5–4 s</td><td>&gt; 4 s</td></tr>
    <tr><td><b>INP</b></td><td>responsiveness</td><td>≤ 200 ms</td><td>200–500 ms</td><td>&gt; 500 ms</td></tr>
    <tr><td><b>CLS</b></td><td>visual stability</td><td>≤ 0.1</td><td>0.1–0.25</td><td>&gt; 0.25</td></tr>
  </table>
</div>`,
        },
        {
          title: "Tools to find performance problems",
          summary: "Lighthouse, DevTools, bundle analyzers.",
          definition: "Use lab tools to find problems during development, and real-user monitoring to see what users actually experience.",
          points: [
            "<b>Lighthouse</b> (Chrome DevTools): score + list of fixes for performance, accessibility, SEO.",
            "<b>DevTools Performance tab</b>: record a session, find long tasks (&gt; 50 ms) and slow functions.",
            "<b>DevTools Network tab</b>: request sizes, waterfall, caching, slow APIs.",
            "<b>Angular DevTools</b> profiler: which components run change detection and how long it takes.",
            "<b>Bundle analysis</b>: <code>source-map-explorer</code> / <code>webpack-bundle-analyzer</code> to find large libraries.",
            "<b>DevTools Memory tab</b>: heap snapshots to find memory leaks.",
            "<b>RUM</b> (real user monitoring): <code>web-vitals</code> library, Google Search Console, Sentry, Datadog.",
          ],
          example: `# Analyze what is inside the Angular bundle
ng build --configuration=production --source-map
npx source-map-explorer dist/my-app/browser/*.js

# Lighthouse from the command line
npx lighthouse https://myapp.com --view`,
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      title: "Loading performance",
      description: "Send less, send it faster, and cache it.",
      items: [
        {
          title: "Reduce bundle size",
          summary: "Less JavaScript = faster load and interaction.",
          definition: "JavaScript is the most expensive resource: it must be downloaded, parsed and executed. Ship only what the current page needs.",
          points: [
            "<b>Lazy load routes</b>: <code>loadComponent</code> / <code>loadChildren</code>; each feature becomes its own chunk.",
            "<b>@defer</b> blocks: lazy load heavy parts of a page (charts, editors) on viewport or interaction.",
            "<b>Tree-shaking</b>: production build removes unused code; import only what you use (<code>import { debounce } from 'lodash-es'</code>, not all of lodash).",
            "<b>Replace heavy libraries</b>: moment.js → date-fns / native <code>Intl</code>.",
            "<b>Bundle budgets</b> in <code>angular.json</code>: build warns or fails when bundles grow too big.",
            "<b>Preload</b> likely-next routes after the first load (<code>withPreloading(PreloadAllModules)</code>).",
          ],
          example: `// Lazy route
{ path: 'reports', loadComponent: () => import('./reports/reports.component').then(m => m.ReportsComponent) }

// Lazy part of a template
@defer (on viewport) {
  <app-sales-chart />
} @placeholder {
  <div class="chart-skeleton"></div>
}

// angular.json → budgets
"budgets": [
  { "type": "initial", "maximumWarning": "500kB", "maximumError": "1MB" },
  { "type": "anyComponentStyle", "maximumWarning": "4kB" }
]`,
        },
        {
          title: "Optimize images, fonts and assets",
          summary: "Usually the biggest bytes on a page.",
          definition: "Images and fonts are often most of a page's weight and decide the LCP time.",
          points: [
            "Modern formats: <b>WebP / AVIF</b>; compress; serve the right size (<code>srcset</code>).",
            "<b>NgOptimizedImage</b> (<code>ngSrc</code>): lazy loads by default, warns about missing sizes, <code>priority</code> for the LCP image.",
            "<code>loading=\"lazy\"</code> for below-the-fold images; never for the hero image.",
            "Always set <code>width</code> and <code>height</code> to prevent layout shift (CLS).",
            "Fonts: <code>font-display: swap</code>, preload the main font, use fewer weights, self-host.",
            "Use SVG for icons; minify CSS/JS (done by production build).",
          ],
          example: `import { NgOptimizedImage } from '@angular/common';

<!-- LCP image: loads first -->
<img ngSrc="hero.webp" width="1200" height="600" priority alt="Hero">

<!-- Below the fold: lazy by default -->
<img ngSrc="team.webp" width="400" height="300" alt="Team">

@font-face {
  font-family: 'Inter';
  src: url('/fonts/inter.woff2') format('woff2');
  font-display: swap;   /* show fallback text immediately */
}`,
        },
        {
          title: "Network, caching and CDN",
          summary: "Fewer round trips, smaller transfers.",
          definition: "Make every request cheaper and avoid repeating requests the browser has already made.",
          points: [
            "<b>CDN</b>: serve static files from servers near the user.",
            "<b>Compression</b>: Brotli or gzip on the server.",
            "<b>HTTP caching</b>: hashed file names (<code>main.a1b2c3.js</code>) + <code>Cache-Control: max-age=31536000, immutable</code>; <code>index.html</code> with <code>no-cache</code>.",
            "<b>HTTP/2 or HTTP/3</b>: many requests over one connection.",
            "<b>Resource hints</b>: <code>preconnect</code> to API/CDN, <code>preload</code> critical assets.",
            "<b>Service worker</b> (<code>@angular/pwa</code>): cache the app shell and API responses; works offline.",
          ],
          diagram: `
<div class="dg">
  <div class="dg-steps">
    <div class="dg-step"><b>Browser cache</b><small>hashed JS/CSS cached 1 year</small></div>
    <div class="dg-arrow">→ miss →</div>
    <div class="dg-step"><b>CDN edge</b><small>nearby copy</small></div>
    <div class="dg-arrow">→ miss →</div>
    <div class="dg-step"><b>Origin server</b><small>Brotli compressed</small></div>
  </div>
  <p class="dg-cap">A new deploy changes the file hash, so users get new files without clearing their cache.</p>
</div>`,
        },
        {
          title: "SSR, Hydration and Prerendering",
          summary: "Show content before JavaScript runs.",
          definition: "By default an Angular SPA shows a blank page until JavaScript loads. Rendering HTML on the server or at build time shows content much sooner.",
          points: [
            "<b>CSR</b> (client-side rendering): browser builds the page; slower first view, weak SEO.",
            "<b>SSR</b> (server-side rendering): server sends ready HTML per request; faster LCP, better SEO.",
            "<b>Prerendering (SSG)</b>: HTML generated at build time for static pages (blog, landing).",
            "<b>Hydration</b>: Angular reuses the server HTML instead of re-creating it; avoids flicker.",
            "<b>Incremental hydration</b> with <code>@defer (hydrate on …)</code>: hydrate parts only when needed.",
          ],
          example: `ng add @angular/ssr

// app.config.ts
providers: [
  provideClientHydration(withEventReplay()),  // replay clicks made before hydration
]`,
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      title: "Runtime performance (Angular)",
      description: "Keep the UI smooth after the page has loaded.",
      items: [
        {
          title: "Optimize change detection",
          summary: "OnPush, signals, zoneless.",
          definition:
            "By default Angular checks every component on every event. Reduce how often and how much it checks.",
          points: [
            "<b>OnPush</b>: check a component only when an <code>@Input</code> reference changes, an event fires inside it, or the <code>async</code> pipe emits.",
            "With OnPush, use <b>immutable updates</b>: <code>this.items = [...this.items, item]</code>, not <code>push()</code>.",
            "<b>Signals</b>: Angular knows exactly which views depend on which value and updates only those.",
            "<b>Zoneless</b> (<code>provideZonelessChangeDetection()</code>): no zone.js; change detection runs only when signals/events say so.",
            "<code>NgZone.runOutsideAngular()</code>: run frequent events (scroll, mousemove, timers) without triggering change detection.",
          ],
          example: `@Component({
  selector: 'app-product-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <p>Total: {{ total() }}</p>
    @for (p of products(); track p.id) { <app-product [product]="p" /> }
  \`,
})
export class ProductListComponent {
  products = signal<Product[]>([]);
  total = computed(() => this.products().reduce((s, p) => s + p.price, 0));

  add(p: Product) {
    this.products.update(list => [...list, p]);  // new reference
  }
}`,
        },
        {
          title: "Large lists: track, virtual scroll, pagination",
          summary: "Don't render thousands of rows.",
          definition: "Rendering thousands of DOM nodes is slow. Render fewer and re-use existing ones.",
          points: [
            "<b>track</b> in <code>@for</code> (or <code>trackBy</code> in <code>*ngFor</code>): re-use DOM rows instead of re-creating all of them when data refreshes.",
            "<b>Virtual scrolling</b> (CDK): render only the rows visible on screen.",
            "<b>Pagination / infinite scroll</b>: load data in pages from the server.",
            "Keep each row component light; avoid heavy logic per row.",
          ],
          example: `<!-- track by id: only changed rows update -->
@for (user of users(); track user.id) {
  <app-user-row [user]="user" />
}

<!-- CDK virtual scroll: ~20 DOM rows for 10,000 items -->
<cdk-virtual-scroll-viewport itemSize="48" class="list">
  <div *cdkVirtualFor="let user of users">{{ user.name }}</div>
</cdk-virtual-scroll-viewport>`,
        },
        {
          title: "Template best practices",
          summary: "Pure pipes and computed values, not method calls.",
          definition: "Anything in a template runs on every change detection cycle, so keep templates cheap.",
          points: [
            "Don't call methods in templates (<code>{{ getTotal() }}</code>): they run on every check.",
            "Use <b>pure pipes</b> or <b>computed signals</b>: recalculated only when inputs change.",
            "Avoid deep nesting and huge templates; split into small OnPush components.",
            "Use <code>@if</code> to avoid creating hidden heavy components instead of hiding them with CSS.",
          ],
          compile: {
            title: "Slow vs fast",
            from: "❌ Runs every change detection",
            to: "✔ Runs only when data changes",
            input: `<p>{{ formatPrice(order.total) }}</p>
<p>{{ getActiveUsers().length }}</p>`,
            output: `<p>{{ order.total | currency:'INR' }}</p>
<p>{{ activeUserCount() }}</p>

// component
activeUserCount = computed(
  () => this.users().filter(u => u.active).length
);`,
          },
        },
        {
          title: "Avoid memory leaks",
          summary: "Clean up subscriptions and listeners.",
          definition: "A leak happens when objects stay in memory after a component is destroyed, usually because a subscription or listener is still active. The app slows down over time.",
          points: [
            "Prefer the <b><code>async</code> pipe</b> or <code>toSignal()</code>: they unsubscribe automatically.",
            "Use <b><code>takeUntilDestroyed()</code></b> for manual subscriptions.",
            "Remove manual event listeners, <code>setInterval</code> and timers in <code>ngOnDestroy</code> / <code>DestroyRef.onDestroy</code>.",
            "HTTP calls complete on their own; <code>interval</code>, <code>fromEvent</code>, Subjects and store selectors don't.",
            "Find leaks with the DevTools Memory tab: compare heap snapshots before and after navigating.",
          ],
          example: `import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

export class DashboardComponent {
  private destroyRef = inject(DestroyRef);

  constructor() {
    interval(5000)
      .pipe(takeUntilDestroyed())          // auto unsubscribe on destroy
      .subscribe(() => this.refresh());

    const id = setInterval(() => this.tick(), 1000);
    this.destroyRef.onDestroy(() => clearInterval(id));
  }

  // or simply: data = toSignal(this.api.getData());
}`,
        },
        {
          title: "Heavy work: Web Workers, debounce and throttle",
          summary: "Keep the main thread free.",
          definition: "Long JavaScript tasks block clicks and scrolling (bad INP). Move them off the main thread or run them less often.",
          points: [
            "<b>Web Worker</b> (<code>ng generate web-worker</code>): run heavy calculations (parsing, sorting large data, image processing) in the background.",
            "<b>debounceTime</b>: wait until the user stops typing (search box).",
            "<b>throttleTime</b>: at most once per interval (scroll, resize).",
            "Break long tasks into smaller chunks; avoid synchronous loops over huge arrays in the UI.",
          ],
          example: `// Search: wait 300 ms after typing, cancel old requests
this.search.valueChanges.pipe(
  debounceTime(300),
  distinctUntilChanged(),
  switchMap(term => this.api.search(term))
).subscribe(r => this.results.set(r));

// Scroll: handle at most every 200 ms
fromEvent(window, 'scroll').pipe(throttleTime(200))
  .subscribe(() => this.checkPosition());

// Web worker
const worker = new Worker(new URL('./report.worker', import.meta.url));
worker.onmessage = ({ data }) => this.report.set(data);
worker.postMessage(largeDataset);`,
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      title: "Data, API & backend",
      description: "Faster data means faster screens.",
      items: [
        {
          title: "Optimize API calls from the frontend",
          summary: "Fewer, smaller, cached requests.",
          definition: "Slow or repeated API calls are a common cause of slow screens. Call less, fetch less, and reuse results.",
          points: [
            "<b>Cache</b> responses that rarely change: <code>shareReplay(1)</code> in a service, or HTTP caching / service worker.",
            "<b>Cancel</b> outdated requests with <code>switchMap</code>.",
            "<b>Parallel</b> independent calls with <code>forkJoin</code> instead of one after another.",
            "<b>Paginate</b> and <b>filter on the server</b>; don't download everything and filter in the browser.",
            "Request only needed fields (GraphQL or lean DTOs); avoid duplicate calls from multiple components.",
            "Show skeletons / optimistic UI so the app <b>feels</b> fast.",
          ],
          example: `@Injectable({ providedIn: 'root' })
export class CountryService {
  private http = inject(HttpClient);
  // fetched once, shared by every subscriber
  readonly countries$ = this.http.get<Country[]>('/api/countries').pipe(shareReplay(1));
}

// Load in parallel, not one after another
forkJoin({
  user: this.api.getUser(id),
  orders: this.api.getOrders(id),
}).subscribe(({ user, orders }) => { /* ... */ });

// Server-side pagination
this.http.get<Page<Order>>('/api/orders', { params: { page: 1, size: 20 } });`,
        },
        {
          title: "Backend and database performance",
          summary: "Indexes, caching, N+1, async jobs.",
          definition: "A fast UI still waits on the API. Most backend slowness comes from the database.",
          points: [
            "<b>Indexes</b> on columns used in WHERE / JOIN / ORDER BY; check with <code>EXPLAIN</code> (see MySQL tab).",
            "<b>N+1 problem</b>: 1 query for a list + 1 per item. Fix with a JOIN or batch query.",
            "<b>Caching</b>: Redis / in-memory for frequent reads.",
            "<b>Pagination</b>, <code>SELECT</code> only needed columns.",
            "<b>Async processing</b>: queues for slow work (emails, reports) so the API responds quickly.",
            "Connection pooling, response compression, horizontal scaling behind a load balancer.",
          ],
          compile: {
            title: "N+1 problem",
            from: "❌ N+1 queries",
            to: "✔ 1 query",
            input: `SELECT * FROM orders;            -- 1 query
-- then for each of 100 orders:
SELECT * FROM users WHERE id = ?;  -- 100 queries`,
            output: `SELECT o.id, o.amount, u.name
FROM orders o
JOIN users u ON u.id = o.user_id;  -- 1 query`,
          },
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      title: "Interview answer",
      description: "Ready-to-say answer for the most common performance question.",
      items: [
        {
          title: "\"How do you optimize application performance?\"",
          summary: "6-step answer, ready to say.",
          definition:
            "Go layer by layer: find the bottleneck, fix frontend, API, database and network, then measure and monitor. End with one real result and its numbers.",
          points: [
            "<b>1. Identify bottlenecks</b>: First I measure with Chrome DevTools, Lighthouse and Angular DevTools, checking Core Web Vitals (LCP, INP, CLS), bundle size and slow API calls.",
            "<b>2. Frontend optimization</b>: I use lazy loading and <code>@defer</code>, OnPush change detection with signals, <code>track</code> and virtual scrolling for large lists, RxJS operators like <code>debounceTime</code>, <code>switchMap</code> and <code>shareReplay</code>, proper unsubscribing to avoid memory leaks, and smaller bundles.",
            "<b>3. API optimization</b>: I reduce unnecessary API calls, add pagination and caching, run independent calls in parallel, and keep response payloads small.",
            "<b>4. Database optimization</b>: I analyze slow queries with <code>EXPLAIN</code>, add the right indexes, and optimize joins, including fixing N+1 queries.",
            "<b>5. Network optimization</b>: I use Gzip/Brotli compression, browser caching, a CDN, and optimized images (WebP, lazy loading).",
            "<b>6. Measure and monitor</b>: I compare the numbers before and after each change, and keep monitoring with bundle budgets and Lighthouse checks in CI so performance doesn't get worse again.",
            "<b>Closing line</b> (use your own real numbers): <i>\"For example, in my last project this reduced the initial bundle from about 2 MB to 650 KB and brought page load from 6 seconds down to under 2 seconds.\"</i>",
          ],
        },
      ],
    },
  ],
});
