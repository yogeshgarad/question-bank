// Coding tab > Scenario based questions.
// Item: { title, summary, definition (the scenario), points (the answer), solution? (code) }
(() => {
  // practice: true hides the answer behind "Show answer"
  const practice = (items) => items.map((item) => ({ practice: true, ...item }));

  window.QB_SECTIONS.find((s) => s.id === "coding").tabs.push({
    id: "scenarios",
    label: "Scenario Based Questions",
    description: "\"What would you do if...\" questions. Say your answer aloud first, then compare.",
    groups: [
      {
        title: "Performance and Debugging",
        description: "Start with how you would find the cause, then the fix.",
        items: practice([
          {
            title: "The first page loads slowly",
            summary: "Large bundle, slow start.",
            definition: "Users complain that your Angular app takes 8 seconds to open. What do you do?",
            points: [
              "<b>Measure first</b>: Lighthouse and the Network tab; check the bundle sizes that <code>ng build</code> prints.",
              "<b>Lazy load</b> routes with <code>loadComponent</code>, and heavy page parts with <code>@defer</code>.",
              "<b>Remove or replace</b> large libraries; import only what is used.",
              "<b>Images</b>: compress them and use <code>NgOptimizedImage</code>.",
              "<b>Server</b>: gzip/brotli, caching, CDN; SSR if the first view or SEO matters.",
              "Measure again and compare.",
            ],
            solution: `export const routes: Routes = [
  {
    path: 'reports',
    loadComponent: () => import('./reports').then((m) => m.Reports),
  },
];`,
          },
          {
            title: "A list of 10,000 rows is slow",
            summary: "Scrolling lags.",
            definition: "A table with 10,000 records makes the page freeze. How do you fix it?",
            points: [
              "<b>Server-side pagination</b>: load only 20 to 50 rows at a time. Best first choice.",
              "<b>Virtual scrolling</b> (Angular CDK): only the visible rows are in the DOM.",
              "Use <code>track item.id</code> in <code>@for</code> so rows are reused.",
              "Don't call functions in the template; use <code>computed()</code> or a pure pipe.",
            ],
            solution: `<cdk-virtual-scroll-viewport itemSize="40" style="height: 400px">
  <div *cdkVirtualFor="let user of users">{{ user.name }}</div>
</cdk-virtual-scroll-viewport>`,
          },
          {
            title: "The app gets slower the longer it is used",
            summary: "Memory leak.",
            definition: "After moving between pages for some time, the app becomes slow and API calls run more than once. What is wrong?",
            points: [
              "Likely a <b>memory leak</b>: subscriptions, timers or event listeners are not cleaned up.",
              "<b>Confirm</b>: Chrome DevTools &rarr; Memory, take heap snapshots before and after navigating.",
              "<b>Fix</b>: <code>takeUntilDestroyed()</code>, the <code>async</code> pipe or <code>toSignal()</code>; clear timers in <code>ngOnDestroy</code>.",
              "HttpClient calls complete on their own; <code>interval</code>, Subjects and <code>valueChanges</code> usually do not.",
            ],
            solution: `@Component({ selector: 'app-live', template: '' })
export class Live {
  constructor() {
    interval(5000)
      .pipe(takeUntilDestroyed())     // stops when the component is destroyed
      .subscribe(() => console.log('refresh'));
  }
}`,
          },
          {
            title: "Data changed but the screen did not",
            summary: "OnPush and mutation.",
            definition: "You add an item to an array and the console shows it, but the UI does not update. Why?",
            points: [
              "The array was <b>mutated</b> with <code>push()</code>, so its reference is the same. <code>OnPush</code> components and signals only notice a <b>new reference</b>.",
              "<b>Fix</b>: create a new array: <code>[...items, newItem]</code>.",
              "Another cause: a plain property changed in async code in a zoneless or OnPush app. Use a <b>signal</b>, or <code>markForCheck()</code>.",
            ],
            solution: `const items = signal<string[]>([]);

// Wrong: same array, no update
// items().push('new');

// Right: new array
items.update((list) => [...list, 'new']);`,
          },
          {
            title: "Works locally but fails in production",
            summary: "404, CORS, environment.",
            definition: "Everything works on your machine, but in production a page refresh gives 404 and some API calls fail. How do you debug it?",
            points: [
              "<b>404 on refresh</b>: the server looks for a real file at that path. Redirect all routes to <code>index.html</code>.",
              "<b>CORS error</b>: the backend must allow the production domain. A dev proxy hides this locally.",
              "<b>Wrong API URL</b>: check the production environment settings.",
              "<b>Mixed content</b>: an HTTPS page can't call an HTTP API.",
              "Check the Console and Network tabs, then run a production build locally.",
            ],
            solution: `# nginx: send every route to Angular
location / {
  try_files $uri $uri/ /index.html;
}`,
          },
          {
            title: "ExpressionChangedAfterItHasBeenChecked",
            summary: "Common development error.",
            definition: "You see ExpressionChangedAfterItHasBeenCheckedError in the console. What does it mean and how do you fix it?",
            points: [
              "A value used in the template changed <b>after</b> Angular had already checked it in the same cycle.",
              "Typical causes: changing data in <code>ngAfterViewInit</code>, or a child changing its parent's data while rendering.",
              "It appears only in development mode, but it points to a real problem.",
              "<b>Fix</b>: move the change earlier (<code>ngOnInit</code>), or calculate the value with <code>computed()</code>. Avoid hiding it with <code>setTimeout</code>.",
            ],
          },
        ]),
      },
      {
        title: "API and RxJS",
        description: "Choosing the right operator is the main point.",
        items: practice([
          {
            title: "Load three APIs together",
            summary: "forkJoin.",
            definition: "A dashboard needs users, orders and products from three APIs. Show the page when all are ready. What if one fails?",
            points: [
              "Use <b><code>forkJoin</code></b>: runs all in parallel and gives the results when all complete.",
              "If one fails, the whole <code>forkJoin</code> fails. Add <code>catchError</code> to each call that may fail.",
              "Like <code>Promise.all</code> for Observables.",
            ],
            solution: `export function loadDashboard(http: HttpClient) {
  return forkJoin({
    users: http.get<string[]>('/api/users'),
    orders: http.get<string[]>('/api/orders').pipe(catchError(() => of([] as string[]))),
    products: http.get<string[]>('/api/products'),
  });
}
// loadDashboard(http).subscribe(({ users, orders, products }) => ...)`,
          },
          {
            title: "Second API needs the first result",
            summary: "switchMap, not nested subscribe.",
            definition: "You get a user first, then need the user's orders with that id. How do you write it?",
            points: [
              "Use <b><code>switchMap</code></b> to go from the first call to the second.",
              "Avoid a <code>subscribe</code> inside a <code>subscribe</code>: hard to read, cancel and handle errors.",
            ],
            solution: `interface User { id: number; name: string; }

export function loadOrders(http: HttpClient) {
  return http.get<User>('/api/me').pipe(
    switchMap((user) => http.get<string[]>('/api/users/' + user.id + '/orders'))
  );
}`,
          },
          {
            title: "User clicks Submit many times",
            summary: "Duplicate orders.",
            definition: "Users double-click the Pay button and two orders are created. How do you stop it?",
            points: [
              "<b>Disable the button</b> while the request is running.",
              "Or use <b><code>exhaustMap</code></b>: ignores new clicks until the current request finishes.",
              "<b>Backend</b>: use an idempotency key, because the frontend alone can't guarantee it.",
              "Quick recall: <code>switchMap</code> cancels the old one, <code>exhaustMap</code> ignores the new one, <code>concatMap</code> queues, <code>mergeMap</code> runs all together.",
            ],
            solution: `@Component({
  selector: 'app-pay',
  template: \`<button [disabled]="saving()" (click)="pay()">Pay</button>\`,
})
export class Pay {
  private http = inject(HttpClient);
  saving = signal(false);

  pay() {
    if (this.saving()) return;
    this.saving.set(true);
    this.http.post('/api/orders', {})
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe();
  }
}`,
          },
          {
            title: "The token expires while the user is working",
            summary: "Refresh token flow.",
            definition: "The access token expires after 15 minutes. How do you keep the user logged in without losing their work?",
            points: [
              "In an <b>interceptor</b>, catch the 401, call the refresh API, then <b>retry</b> the original request with the new token.",
              "If the refresh fails, log the user out.",
              "Never refresh for the refresh call itself, or it loops.",
              "If many requests fail together, share <b>one</b> refresh call between them (for example with <code>shareReplay(1)</code>).",
            ],
            solution: `export const refreshInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const withToken = (token: string) =>
    req.clone({ setHeaders: { Authorization: 'Bearer ' + token } });

  if (req.url.includes('/refresh')) return next(req);

  return next(withToken(auth.token())).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status !== 401) return throwError(() => err);
      return auth.refreshToken().pipe(
        catchError((e) => {
          auth.logout();
          return throwError(() => e);
        }),
        switchMap((newToken) => next(withToken(newToken)))
      );
    })
  );
};`,
          },
          {
            title: "The API fails sometimes",
            summary: "Retry and global errors.",
            definition: "An API randomly fails with a 503 error. How do you handle it for the user, and across the whole app?",
            points: [
              "<b>Retry</b> a few times with a delay, only for safe requests such as GET.",
              "Then show a friendly message with a <b>Try again</b> button.",
              "Handle common errors (401, 403, 500) in one <b>interceptor</b>.",
              "Use a custom <code>ErrorHandler</code> to log unexpected errors to a monitoring tool.",
            ],
            solution: `export function getReport(http: HttpClient) {
  return http.get<string[]>('/api/report').pipe(
    retry({ count: 3, delay: (_error, attempt) => timer(attempt * 1000) })   // 1s, 2s, 3s
  );
}`,
          },
        ]),
      },
      {
        title: "Routing, Security and Design",
        description: "Asked to check real project experience.",
        items: practice([
          {
            title: "Route id changes but the data stays old",
            summary: "Component is reused.",
            definition: "You go from /users/1 to /users/2. The URL changes, but the page still shows user 1. Why?",
            points: [
              "Angular <b>reuses the same component</b>, so <code>ngOnInit</code> does not run again.",
              "<code>route.snapshot</code> is read only once. Subscribe to <b><code>paramMap</code></b> instead.",
              "Add <code>switchMap</code> to load the new user and cancel the old request.",
            ],
            solution: `interface User { id: number; name: string; }

@Component({ selector: 'app-user', template: \`{{ user()?.name }}\` })
export class UserPage {
  private route = inject(ActivatedRoute);
  private http = inject(HttpClient);

  user = toSignal(
    this.route.paramMap.pipe(
      switchMap((params) => this.http.get<User>('/api/users/' + params.get('id')))
    )
  );
}`,
          },
          {
            title: "User leaves with unsaved changes",
            summary: "canDeactivate guard.",
            definition: "A user fills in a long form and clicks another menu by mistake. How do you prevent losing the data?",
            points: [
              "Use a <b><code>canDeactivate</code></b> guard that asks for confirmation if the form is <code>dirty</code>.",
              "It does not cover closing the tab or refreshing; handle the <code>beforeunload</code> event for that.",
              "Extra: save a draft automatically.",
            ],
            solution: `export interface HasUnsavedChanges { hasUnsavedChanges(): boolean; }

export const unsavedGuard: CanDeactivateFn<HasUnsavedChanges> = (component) =>
  component.hasUnsavedChanges()
    ? confirm('You have unsaved changes. Leave this page?')
    : true;

// route: { path: 'edit', component: EditPage, canDeactivate: [unsavedGuard] }`,
          },
          {
            title: "Different menus for Admin and User",
            summary: "Role-based access.",
            definition: "Admins see all menus, normal users see only some. How do you build it?",
            points: [
              "Get the role from the login response or token and keep it in an <code>AuthService</code>.",
              "<b>Menu</b>: show items based on the role with <code>@if</code>, or a custom directive.",
              "<b>Routes</b>: a role guard, so typing the URL does not work either.",
              "<b>API</b>: the backend must check the role. Hiding a button is not security.",
            ],
            solution: `export const roleGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const allowed: string[] = route.data['roles'] ?? [];
  return allowed.includes(auth.role()) || router.createUrlTree(['/forbidden']);
};

// route: { path: 'admin', component: AdminPage, canActivate: [roleGuard], data: { roles: ['admin'] } }`,
          },
          {
            title: "Share data between unrelated components",
            summary: "Service or store?",
            definition: "The header, cart page and product page all need the cart data. How do you share it? When do you use NgRx?",
            points: [
              "<b>Parent and child</b>: <code>input()</code> and <code>output()</code>.",
              "<b>Unrelated components</b>: a shared service with a signal or <code>BehaviorSubject</code>.",
              "<b>NgRx</b>: large apps where many features change the same state and you need clear tracking.",
              "Data is lost on refresh: save it in <code>localStorage</code> or on the server.",
              "Full code: see <b>Shared Cart Service</b> in the Angular Coding tab.",
            ],
          },
          {
            title: "Migrate an old Angular app",
            summary: "Step by step upgrade.",
            definition: "You get an Angular 12 project and must bring it to the latest version. How do you plan it?",
            points: [
              "Upgrade <b>one major version at a time</b> with <code>ng update</code>, following the official Angular Update Guide.",
              "Check first that the third-party libraries support each version.",
              "Build, run the tests and commit after every step.",
              "Move to new features later and gradually: standalone components, <code>@if</code> / <code>@for</code>, signals. The CLI has migrations for most of them.",
            ],
            solution: `ng update @angular/core@13 @angular/cli@13
# build, test, commit, then 14, 15, ...

ng generate @angular/core:standalone
ng generate @angular/core:control-flow`,
          },
        ]),
      },
    ],
  });
})();
