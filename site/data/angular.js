// Angular tab.
// Each group: { title, description, items: [{ title, summary, definition, example? }] }
// Source: Angular_Complete_Notes_26_Topics_With_Short_Examples.pdf (Interview Preparations/pradip sir)
(window.QB_SECTIONS = window.QB_SECTIONS || []).push({
  id: "angular",
  label: "Angular",
  description: "Angular concepts with definitions and practice examples.",
  groups: [
    {
      title: "Angular Complete Notes (Angular 17+)",
      description: "26 core topics: theory plus short examples to practise.",
      items: [
        {
          title: "Angular Basics",
          summary: "TypeScript-based SPA framework.",
          definition:
            "Angular is a <b>component-based front-end framework</b> used to build dynamic single-page web applications (SPAs) using <b>TypeScript</b>.",
          example: `<!-- index.html -->
<body>
  <app-root></app-root>
</body>

// main.ts
bootstrapApplication(AppComponent, appConfig);

// app.component.ts
@Component({
  selector: 'app-root',
  standalone: true,
  template: '<h1>Hello Angular</h1>',
})
export class AppComponent {}`,
        },
        {
          title: "Components",
          summary: "Building blocks that control a part of the UI.",
          definition:
            "A component is a <b>reusable building block</b> used to create user interfaces in single-page applications.",
          points: [
            "It is a TypeScript class with the <code>@Component</code> decorator, which links a <code>selector</code>, a template and styles.",
            "<b>Standalone components</b> (the default since Angular 19) list what they use in <code>imports</code>, with no NgModule needed.",
          ],
          example: `@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CommonModule],
  template: '<p>User: {{ name }}</p>',
  styles: ['p { color: teal; }'],
})
export class UserComponent {
  name = 'Pradip';
}

<!-- use it in a parent template -->
<app-user></app-user>`,
        },
        {
          title: "Templates & Data Binding",
          summary: "Sync the UI with component data.",
          definition:
            "Data binding is the way to <b>communicate between the TypeScript code</b> of your component <b>and its HTML view</b>.",
          points: [
            "<b>Interpolation</b> <code>{{ data }}</code>: component → view.",
            "<b>Property binding</b> <code>[property]=\"data\"</code>: component → view.",
            "<b>Event binding</b> <code>(event)=\"expression\"</code>: view → component.",
            "<b>Two-way binding</b> <code>[(ngModel)]=\"data\"</code>: both ways, kept in sync automatically (event + property binding); needs <code>FormsModule</code>.",
          ],
          example: `// component.ts
name = 'Pradip';
isDisabled = true;
save() { console.log('saved', this.name); }

<!-- template.html -->
<p>{{ name }}</p>                          <!-- interpolation -->
<button [disabled]="isDisabled">Save</button> <!-- property -->
<button (click)="save()">Save</button>       <!-- event -->
<input [(ngModel)]="name">                  <!-- two-way -->`,
        },
        {
          title: "Directives",
          summary: "Change DOM layout or appearance.",
          definition:
            "Directives are special Angular classes used to <b>modify the behavior, appearance, or structure</b> of HTML elements in the DOM.",
          points: [
            "<b>Structural</b>: change the structure of the DOM by adding or removing elements. <code>*ngIf</code>, <code>*ngFor</code>, or the newer <code>@if</code> / <code>@for</code> blocks.",
            "<b>Attribute</b>: modify how an element looks or behaves, but don't add or remove elements. <code>[ngClass]</code>, <code>[ngStyle]</code>, or your own.",
            "<b>Component</b>: a directive with its own HTML template; every component is a component directive.",
          ],
          example: `<!-- Structural (old and new syntax) -->
<p *ngIf="isLoggedIn">Welcome User</p>

@if (isLoggedIn) {
  <p>Welcome User</p>
} @else {
  <p>Please log in</p>
}

@for (user of users; track user.id) {
  <li>{{ user.name }}</li>
}

<!-- Custom attribute directive -->
@Directive({ selector: '[appHighlight]', standalone: true })
export class HighlightDirective {
  constructor(el: ElementRef) {
    el.nativeElement.style.background = 'yellow';
  }
}
<p appHighlight>Highlighted text</p>`,
        },
        {
          title: "Pipes",
          summary: "Transform data for display.",
          definition:
            "A pipe is a feature in Angular used to <b>transform or format data in the template</b> without changing the original value.",
          points: [
            "Used with the <code>|</code> operator.",
            "Built-in: <code>date</code>, <code>currency</code>, <code>uppercase</code>, <code>slice</code>, <code>json</code>, <code>async</code>.",
            "<b>Parameterized pipe</b>: takes extra arguments to customize the output, e.g. <code>currency:'INR'</code>.",
            "<b>Custom pipes</b>: created with <code>@Pipe</code>. Pipes are <b>pure</b> by default: they rerun only when the input reference changes.",
          ],
          example: `<p>{{ today | date:'shortDate' }}</p>
<p>{{ price | currency:'INR' }}</p>
<p>{{ users$ | async | json }}</p>

// Custom pipe
@Pipe({ name: 'shorten', standalone: true })
export class ShortenPipe implements PipeTransform {
  transform(value: string, limit = 10): string {
    return value.length > limit ? value.slice(0, limit) + '…' : value;
  }
}
<p>{{ 'Angular interview notes' | shorten:7 }}</p> <!-- Angular… -->`,
        },
        {
          title: "Lifecycle Hooks",
          summary: "Hook into create, update and destroy phases.",
          definition:
            "Lifecycle hooks are <b>predefined methods that Angular calls</b> at different stages of a component's lifecycle.",
          points: [
            "Order: <code>constructor</code> → <code>ngOnChanges</code> (input changed) → <code>ngOnInit</code> → <code>ngDoCheck</code> → <code>ngAfterContentInit</code> → <code>ngAfterViewInit</code> → <code>ngOnDestroy</code>. (The constructor itself is not a hook.)",
            "<b>constructor</b>: runs when the class is created; good for injecting services.",
            "<b>ngOnInit</b>: called once after the component is initialized; good for fetching API data and subscribing.",
            "<b>ngOnDestroy</b>: called just before the component is destroyed; used to clean up (unsubscribe).",
          ],
          example: `export class UserComponent implements OnInit, OnChanges, OnDestroy {
  @Input() userId!: number;
  private sub?: Subscription;

  ngOnChanges(changes: SimpleChanges) {
    console.log('userId changed', changes['userId']);
  }

  ngOnInit() {
    console.log('Component Initialized');
    this.sub = interval(1000).subscribe();
  }

  ngOnDestroy() {
    this.sub?.unsubscribe(); // avoid memory leaks
  }
}`,
        },
        {
          title: "Dependency Injection",
          summary: "Angular supplies dependencies automatically.",
          definition:
            "Dependency Injection (DI) is a <b>design pattern where Angular automatically provides (injects)</b> the required services or objects to a component, instead of the component creating them manually.",
          points: [
            "Inject through the constructor or the <code>inject()</code> function.",
            "Advantages: shared single instance, loose coupling, easier testing and mocking.",
            "Where a service is provided (<code>root</code>, a component, a route) decides its scope.",
          ],
          example: `// Constructor injection
constructor(private userService: UserService) {}

// inject() function (Angular 14+)
export class UserListComponent {
  private userService = inject(UserService);
  users = this.userService.getUsers();
}

// Component-level provider: new instance per component
@Component({
  selector: 'app-cart',
  providers: [CartService],
  template: '...',
})
export class CartComponent {}`,
        },
        {
          title: "Services",
          summary: "Reusable business logic and data access.",
          definition:
            "A service is a TypeScript class that contains <b>reusable code (business logic)</b>, which can be shared across multiple components using Dependency Injection.",
          points: [
            "Marked with the <code>@Injectable</code> decorator; create one with <code>ng g s service-name</code>.",
            "Typical uses: API calls, sharing data, utilities.",
            "<code>providedIn: 'root'</code> makes it a singleton for the whole app and allows tree-shaking.",
          ],
          example: `@Injectable({ providedIn: 'root' })
export class UserService {
  private http = inject(HttpClient);

  getUsers() {
    return this.http.get<User[]>('/api/users');
  }
}`,
        },
        {
          title: "Routing & Navigation",
          summary: "Navigate between different views.",
          definition:
            "Routing is a feature in Angular that allows <b>navigation between different views or components using URLs</b>, without reloading the entire web page.",
          points: [
            "<b>Routes array</b>: maps each URL path to a component; enabled with <code>provideRouter(routes)</code>.",
            "<b>routerLink</b>: directive to navigate without refreshing the page; use <code>Router.navigate()</code> in code.",
            "<b>router-outlet</b>: placeholder where the routed component is displayed.",
            "Also supports route params, query params, child routes, redirects and the wildcard route <code>**</code>.",
          ],
          example: `// app.routes.ts
export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'user/:id', component: UserDetailComponent },
  { path: '**', component: NotFoundComponent },
];

// app.config.ts
providers: [provideRouter(routes)]

<!-- template -->
<a routerLink="/home">Home</a>
<router-outlet></router-outlet>

// read the param
id = inject(ActivatedRoute).snapshot.paramMap.get('id');

// navigate in code
this.router.navigate(['/user', 5]);`,
        },
        {
          title: "Lazy Loading",
          summary: "Load code only when required.",
          definition:
            "Lazy loading splits the app into separate bundles that download only when the user opens that route. This makes the first load faster. Use <code>loadComponent</code> for one standalone component or <code>loadChildren</code> for a group of routes. <code>@defer</code> lazy-loads part of a template.",
          example: `export const routes: Routes = [
  {
    path: 'admin',
    loadChildren: () =>
      import('./admin/admin.routes').then(m => m.ADMIN_ROUTES),
  },
  {
    path: 'profile',
    loadComponent: () =>
      import('./profile/profile.component').then(m => m.ProfileComponent),
  },
];

<!-- Lazy load a block of the template (Angular 17+) -->
@defer (on viewport) {
  <app-heavy-chart />
} @placeholder {
  <p>Loading chart…</p>
}`,
        },
        {
          title: "Forms",
          summary: "Template-driven and reactive form handling.",
          definition:
            "Angular Forms are a feature used to <b>create and manage forms</b>. There are two types: <b>Template-Driven</b> and <b>Reactive</b>.",
          points: [
            "<b>Template-Driven</b>: most of the form logic and validation is written in the HTML template using directives like <code>ngModel</code> and <code>ngForm</code>. For small, simple forms (login, contact).",
            "<b>Reactive</b>: the form structure and logic are defined in the component class using <code>FormControl</code> and <code>FormGroup</code>, with <code>Validators</code>. For big, complex, dynamic forms; easier to test.",
          ],
          example: `export class SignupComponent {
  form = new FormGroup({
    name: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
  });

  submit() {
    if (this.form.valid) console.log(this.form.value);
  }
}

<form [formGroup]="form" (ngSubmit)="submit()">
  <input formControlName="name">
  <input formControlName="email">
  @if (form.controls.email.invalid && form.controls.email.touched) {
    <small>Enter a valid email</small>
  }
  <button [disabled]="form.invalid">Sign up</button>
</form>`,
        },
        {
          title: "HTTP & API",
          summary: "Talk to the server with HttpClient.",
          definition:
            "HttpClient is an Angular service used to <b>make HTTP calls</b> like GET, POST, PUT and DELETE to a backend server or API.",
          points: [
            "Register it with <code>provideHttpClient()</code>.",
            "Methods return <b>Observables</b>; the request is sent only when subscribed.",
            "<b>HTTP Interceptor</b>: a centralized mechanism to intercept and modify all outgoing requests and incoming responses (add tokens, handle errors).",
          ],
          example: `// app.config.ts
providers: [provideHttpClient(withInterceptors([authInterceptor]))]

// service
getUsers() {
  return this.http.get<User[]>('/api/users');
}
addUser(user: User) {
  return this.http.post<User>('/api/users', user);
}

// component
this.userService.getUsers().subscribe({
  next: users => (this.users = users),
  error: err => console.error(err),
});`,
        },
        {
          title: "Authentication (JWT)",
          summary: "Stateless authentication with tokens.",
          definition:
            "JWT Authentication is a login method where the <b>server issues a signed token</b> after verifying credentials, and the <b>client uses that token</b> for all future authorized API requests.",
          points: [
            "The client sends the token in the <code>Authorization</code> header, usually added by an HTTP interceptor; the server needs no session.",
            "<b>Authentication</b> verifies who the user is; <b>authorization</b> decides what they can access based on their role.",
          ],
          example: `// Header sent with each request
Authorization: Bearer <token>

// Functional interceptor
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');
  if (token) {
    req = req.clone({
      setHeaders: { Authorization: \`Bearer \${token}\` },
    });
  }
  return next(req);
};`,
        },
        {
          title: "Guards",
          summary: "Protect routes from unauthorized access.",
          definition:
            "Route Guards <b>control whether a user can access a route</b> or not.",
          points: [
            "<b>AuthGuard</b>: a specific route guard used for authentication, typically using <code>canActivate</code>.",
            "Types: <code>canActivate</code>, <code>canActivateChild</code>, <code>canDeactivate</code> (leaving a page), <code>canMatch</code>, and <code>resolve</code> (load data first).",
            "Modern Angular uses functional guards (<code>CanActivateFn</code>) with <code>inject()</code>.",
          ],
          example: `export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.isLoggedIn() ? true : router.createUrlTree(['/login']);
};

// app.routes.ts
{ path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] }`,
        },
        {
          title: "Decorators",
          summary: "Add metadata to classes and members.",
          definition:
            "A decorator is a <b>special function that adds extra information (called metadata)</b> to a class. It helps Angular understand what kind of class it is, such as a component, service, pipe or module.",
          points: [
            "<b>Class decorators</b>: <code>@Component</code>, <code>@Directive</code>, <code>@Pipe</code>, <code>@Injectable</code>, <code>@NgModule</code>.",
            "<b>Property decorators</b>: used on class properties to define their behavior and enable communication between components. <code>@Input</code>, <code>@Output</code>, <code>@ViewChild</code>.",
            "<b>Method decorator</b>: <code>@HostListener</code>.",
          ],
          example: `// child.component.ts
export class ChildComponent {
  @Input() userName!: string;
  @Output() selected = new EventEmitter<string>();

  @HostListener('click')
  onClick() {
    this.selected.emit(this.userName);
  }
}

<!-- parent template -->
<app-child [userName]="name" (selected)="onSelect($event)"></app-child>`,
        },
        {
          title: "State Management",
          summary: "Share data across components.",
          definition:
            "State management keeps shared data in one place so components stay in sync. Options: a service with a <code>BehaviorSubject</code> or signals (simple apps), or a library like NgRx (actions, reducers, selectors, effects) for large apps.",
          example: `@Injectable({ providedIn: 'root' })
export class UserStore {
  private user$ = new BehaviorSubject<User | null>(null);
  readonly currentUser$ = this.user$.asObservable();

  setUser(user: User) {
    this.user$.next(user);
  }
}

// any component
user$ = inject(UserStore).currentUser$;
<p>{{ (user$ | async)?.name }}</p>`,
        },
        {
          title: "RxJS",
          summary: "Handle async data streams.",
          definition:
            "RxJS (Reactive Extensions for JavaScript) is a <b>reactive programming library that manages continuous data streams using Observables</b>.",
          points: [
            "<b>Observable</b>: represents a stream of data that emits values over time.",
            "<b>Subscriber</b>: subscribes to the Observable and receives the data it emits.",
            "<b>Operators</b>: functions used in <code>pipe()</code> that act on the emitted values and return a new Observable. <code>map</code>, <code>filter</code>, <code>tap</code>, <code>debounceTime</code>, <code>switchMap</code>, <code>catchError</code>.",
            "<b>Subjects</b> (<code>Subject</code>, <code>BehaviorSubject</code>) can both emit and be subscribed to.",
          ],
          example: `this.obs$.pipe(map(x => x * 2)).subscribe();

// Search box: wait for typing to stop, cancel old requests
this.searchControl.valueChanges.pipe(
  debounceTime(300),
  distinctUntilChanged(),
  switchMap(term => this.api.search(term)),
  catchError(() => of([]))
).subscribe(results => (this.results = results));`,
        },
        {
          title: "Signals",
          summary: "Modern reactive state.",
          definition:
            "A signal is a <b>reactive value that updates only the required part of the UI</b> automatically.",
          points: [
            "<code>signal(0)</code> creates it from an initial value; read it by calling it: <code>count()</code>.",
            "<code>set()</code> / <code>update()</code> change its value.",
            "<code>computed()</code> derives a value from other signals; <code>effect()</code> runs side effects.",
            "Without signals, change detection checks many bindings, even those that haven't changed.",
          ],
          example: `export class CounterComponent {
  count = signal(0);
  double = computed(() => this.count() * 2);

  constructor() {
    effect(() => console.log('count is', this.count()));
  }

  increment() {
    this.count.update(c => c + 1);
  }
}

<p>{{ count() }} x 2 = {{ double() }}</p>
<button (click)="increment()">+1</button>`,
        },
        {
          title: "Performance Optimization",
          summary: "Make change detection and loading faster.",
          definition:
            "Key techniques: <code>OnPush</code> change detection (check only when inputs change or events fire), <code>track</code> in <code>@for</code> lists, pure pipes instead of template method calls, lazy loading and <code>@defer</code>, signals, unsubscribing, and <code>NgOptimizedImage</code>.",
          example: `@Component({
  selector: 'app-user-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    @for (user of users; track user.id) {
      <li>{{ user.name }}</li>
    }
  \`,
})
export class UserListComponent {
  @Input() users: User[] = [];
}`,
        },
        {
          title: "Security",
          summary: "Built-in XSS protection.",
          definition:
            "Angular sanitizes values bound into the DOM, so <code>{{ }}</code> and <code>[innerHTML]</code> cannot run injected scripts (XSS). <code>DomSanitizer.bypassSecurityTrust...</code> turns this off: use it only for trusted content. Also: HttpClient supports XSRF tokens, and route guards protect pages (server must still check access).",
          example: `// component
userInput = '<img src=x onerror="alert(1)">';

<!-- shown as plain text, not run -->
<p>{{ userInput }}</p>

<!-- HTML is sanitized: the onerror attribute is removed -->
<div [innerHTML]="userInput"></div>`,
        },
        {
          title: "Testing",
          summary: "Make sure code works as expected.",
          definition:
            "Unit tests use Jasmine with Karma (or Jest). <code>TestBed</code> creates a test module; <code>ComponentFixture</code> gives access to the component and its DOM. Services are mocked to isolate the unit. E2E tests use tools like Cypress or Playwright.",
          example: `describe('UserComponent', () => {
  let fixture: ComponentFixture<UserComponent>;
  let component: UserComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [UserComponent] });
    fixture = TestBed.createComponent(UserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  it('should show the name', () => {
    component.name = 'Pradip';
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Pradip');
  });
});`,
        },
        {
          title: "Build & Deployment",
          summary: "Optimized production builds.",
          definition:
            "<code>ng build</code> compiles the app ahead of time (AOT) and, in production mode, minifies, tree-shakes and hashes file names. Environment files hold per-environment settings. The <code>dist/</code> output is static files you can host on any web server or CDN.",
          example: `ng build --configuration=production

// environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000',
};

// output to deploy
dist/my-app/browser/`,
        },
        {
          title: "Angular Material & UI",
          summary: "Ready-made UI components.",
          definition:
            "Angular Material is the official component library following Material Design: buttons, forms, tables, dialogs, and more. The CDK underneath gives behaviour without styling (drag-drop, overlays, virtual scroll). Install with <code>ng add @angular/material</code>.",
          example: `ng add @angular/material

@Component({
  standalone: true,
  imports: [MatButtonModule, MatInputModule],
  template: \`
    <button mat-raised-button color="primary">Click</button>
    <mat-form-field>
      <mat-label>Name</mat-label>
      <input matInput>
    </mat-form-field>
  \`,
})
export class DemoComponent {}`,
        },
        {
          title: "Advanced Angular",
          summary: "SSR, hydration and PWA.",
          definition:
            "<b>SSR</b> (Server-Side Rendering) renders pages on the server for faster first paint and better SEO; <b>hydration</b> reuses that HTML in the browser. A <b>PWA</b> (Progressive Web App) adds a service worker for offline use and installability.",
          example: `ng add @angular/ssr     // server-side rendering
ng add @angular/pwa     // service worker + manifest

// app.config.ts
providers: [provideClientHydration()]`,
        },
        {
          title: "Best Practices",
          summary: "Clean architecture for maintainability.",
          definition:
            "Organise code by feature: <code>core</code> for app-wide singletons (auth, interceptors), <code>shared</code> for reusable UI, <code>features</code> for each lazy-loaded area. Keep components thin (logic in services), use smart/presentational components, strong typing, <code>OnPush</code>, and always clean up subscriptions.",
          example: `src/app/
  core/        // services, interceptors, guards (used once)
  shared/      // reusable components, pipes, directives
  features/
    users/     // lazy-loaded feature: routes, components, services
    orders/`,
        },
        {
          title: "Interview Topics",
          summary: "Quick-fire questions to revise.",
          definition:
            "Common Angular interview questions. Try to answer each one in one or two lines, then open its card above to check.",
          example: `Q: What is Lazy Loading?
A: Loading a feature's code only when its route is opened.

Q: Observable vs Promise?
A: Observable: many values, lazy, cancellable. Promise: one value, eager.

Q: What does OnPush do?
A: Runs change detection only on input change, events or async pipe.

Q: switchMap vs mergeMap?
A: switchMap cancels the previous inner request; mergeMap runs all.

Q: Signals vs BehaviorSubject?
A: Signals are synchronous, need no subscribe, and update the view finely.`,
        },
      ],
    },
    // Definitions based on Angular-Book.pdf (Interview Preparations/Books)
    {
      title: "More Angular Concepts",
      description: "Common follow-up questions: SPA, CLI, standalone, component communication, view and content queries.",
      items: [
        {
          title: "Single Page Application (SPA)",
          summary: "One HTML page, content updates dynamically.",
          definition:
            "A Single Page Application is a web application that <b>loads only one HTML page</b> and updates the content dynamically <b>without reloading the entire page</b>.",
          points: [
            "The Angular Router swaps components inside <code>&lt;router-outlet&gt;</code> when the URL changes.",
            "<b>Pros</b>: fast navigation after the first load, smooth app-like experience.",
            "<b>Cons</b>: heavier first load and weaker SEO. Fix with lazy loading and SSR.",
            "Examples: Gmail, Google Maps.",
          ],
          diagram: `
<div class="dg">
  <div class="dg-row">
    <div class="dg-col"><div class="dg-title">Traditional website</div>
      <div class="dg-steps">
        <div class="dg-step"><b>Click link</b></div><div class="dg-arrow">→</div>
        <div class="dg-step bad"><b>Full page reload</b><small>new HTML from the server</small></div>
      </div></div>
    <div class="dg-col"><div class="dg-title">SPA</div>
      <div class="dg-steps">
        <div class="dg-step"><b>Click link</b></div><div class="dg-arrow">→</div>
        <div class="dg-step prod"><b>Swap component</b><small>only data comes from the API</small></div>
      </div></div>
  </div>
</div>`,
        },
        {
          title: "Angular CLI",
          summary: "Command-line tool for Angular projects.",
          definition:
            "Angular CLI is a <b>command-line tool</b> that helps you create, build, and manage Angular projects easily.",
          points: [
            "Install with NPM: <code>npm install -g @angular/cli</code> (needs Node.js).",
            "<code>ng serve</code> runs the app with <b>live reload</b>: the browser refreshes when you save.",
            "<code>ng generate</code> creates components, services, guards and pipes with the right files.",
            "Settings are kept in <code>angular.json</code>.",
          ],
          example: `ng new my-app            # create a project
ng serve                 # run at http://localhost:4200
ng g c user              # generate a component
ng g s user              # generate a service
ng test                  # run unit tests
ng build                 # production build in dist/
ng update                # update Angular versions`,
        },
        {
          title: "Standalone vs Module-based Architecture",
          summary: "Components without NgModules.",
          definition:
            "Standalone Architecture is an Angular architecture where <b>components can function independently without modules</b>.",
          points: [
            "<b>Module-based</b>: the app is structured around <code>@NgModule</code>; components can only be used through a module.",
            "<b>Standalone</b>: each component lists what it needs in its own <code>imports</code>.",
            "<b>Advantages</b>: less boilerplate, simpler structure, faster development, easy lazy loading with <code>loadComponent</code>.",
            "<b>Standalone APIs</b>: <code>bootstrapApplication()</code>, <code>provideRouter()</code>, <code>provideHttpClient()</code>.",
            "Since Angular 19 standalone is the default, so <code>standalone: true</code> is no longer needed.",
          ],
          compile: {
            title: "Module-based vs standalone",
            from: "Module-based (older)",
            to: "Standalone (modern)",
            input: `@NgModule({
  declarations: [AppComponent, UserComponent],
  imports: [BrowserModule, FormsModule],
  bootstrap: [AppComponent],
})
export class AppModule {}

// main.ts
platformBrowserDynamic()
  .bootstrapModule(AppModule);`,
            output: `@Component({
  selector: 'app-root',
  imports: [UserComponent, FormsModule],
  template: '<app-user />',
})
export class App {}

// main.ts
bootstrapApplication(App, appConfig);`,
          },
        },
        {
          title: "@Input, @Output and EventEmitter",
          summary: "Parent-child component communication.",
          definition:
            "<code>@Input</code> lets a child component <b>receive data from its parent</b>. <code>@Output</code> lets a child <b>emit events</b> so the parent can listen to them and receive data.",
          points: [
            "<b>EventEmitter</b>: built-in Angular class used with <code>@Output</code> to emit custom events with <code>emit(data)</code>.",
            "The parent binds input with <code>[message]=\"…\"</code> and listens with <code>(notify)=\"receive($event)\"</code>.",
            "Unrelated components: share data through a <b>service</b>.",
            "Modern signal versions: <code>input()</code>, <code>output()</code> and <code>model()</code> (two-way).",
          ],
          diagram: `
<div class="dg">
  <div class="dg-steps">
    <div class="dg-step"><b>Parent</b><small>[message]="parentMessage"</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step prod"><b>Child</b><small>@Input() message</small></div>
  </div>
  <div class="dg-steps" style="margin-top:8px">
    <div class="dg-step"><b>Parent</b><small>(notify)="receive($event)"</small></div>
    <div class="dg-arrow">←</div>
    <div class="dg-step gate"><b>Child</b><small>@Output() notify.emit(data)</small></div>
  </div>
  <p class="dg-cap">Data goes down with @Input; events come up with @Output.</p>
</div>`,
          example: `// child.ts
export class Child {
  @Input() message = '';
  @Output() notify = new EventEmitter<string>();

  send() {
    this.notify.emit('Hello Parent');
  }
}

<!-- child.html -->
<p>From parent: {{ message }}</p>
<button (click)="send()">Send to Parent</button>

<!-- parent.html -->
<app-child [message]="parentMessage" (notify)="receive($event)"></app-child>
<p>From child: {{ reply }}</p>

// parent.ts
parentMessage = 'Hello Child!';
reply = '';
receive(data: string) { this.reply = data; }

// Modern signal version (child)
message = input('');
notify = output<string>();`,
        },
        {
          title: "@ViewChild and @ViewChildren",
          summary: "Access elements from the component's own template.",
          definition:
            "<code>@ViewChild()</code> is a property decorator used to <b>access an element, directive, or child component from the component's own HTML template</b>. <code>@ViewChildren()</code> gets references to <b>all</b> matching ones.",
          points: [
            "<b>Template reference variable</b> (<code>#nameInput</code>): gives a name to an element in the template.",
            "<b>ElementRef</b>: holds a reference to an HTML element; <code>nativeElement</code> is the actual browser element.",
            "<b>QueryList</b>: the collection returned by <code>@ViewChildren()</code>.",
            "Use them in <b><code>ngAfterViewInit()</code></b>, which runs once after the view is fully initialized; they are normally undefined in the constructor and <code>ngOnInit</code>.",
            "The <code>!</code> in <code>nameInput!</code> tells TypeScript the value will be assigned later.",
          ],
          example: `<!-- template -->
<input #nameInput type="text">
<input #field type="text"> <input #field type="text">
<button (click)="clearAll()">Clear</button>

export class Demo implements AfterViewInit {
  @ViewChild('nameInput') nameInput!: ElementRef<HTMLInputElement>;
  @ViewChildren('field') fields!: QueryList<ElementRef<HTMLInputElement>>;

  ngAfterViewInit() {
    this.nameInput.nativeElement.focus();   // view is ready here
  }

  clearAll() {
    this.fields.forEach(f => (f.nativeElement.value = ''));
  }
}`,
        },
        {
          title: "Content Projection and ng-content",
          summary: "Pass HTML from parent into child.",
          definition:
            "Content projection allows a <b>parent component to pass HTML content into a child component</b> using <code>&lt;ng-content&gt;</code>.",
          points: [
            "<code>&lt;ng-content&gt;</code> is a <b>placeholder</b> in the child's template where the parent's content is displayed.",
            "<b>Multiple slots</b>: <code>&lt;ng-content select=\"[title]\"&gt;</code> picks which content goes where.",
            "<code>@ContentChild()</code> accesses the first projected element; <code>@ContentChildren()</code> accesses all of them.",
            "Read them in <b><code>ngAfterContentInit()</code></b>, which runs once after the content is projected.",
            "ViewChild = the component's <b>own</b> template. ContentChild = content <b>passed in by the parent</b>.",
            "Used for reusable cards, modals, tabs and layouts.",
          ],
          example: `<!-- card.html (child) -->
<div class="card">
  <header><ng-content select="[title]"></ng-content></header>
  <ng-content></ng-content>
</div>

<!-- parent.html -->
<app-card>
  <h3 title #heading>Angular Course</h3>
  <p>Learn Angular step by step.</p>
</app-card>

// card.ts
export class Card implements AfterContentInit {
  @ContentChild('heading') heading!: ElementRef<HTMLHeadingElement>;

  ngAfterContentInit() {
    console.log(this.heading.nativeElement.textContent); // 'Angular Course'
  }
}`,
        },
        {
          title: "Async Pipe",
          summary: "Subscribe in the template, automatically.",
          definition:
            "The async pipe is a built-in Angular pipe that <b>automatically subscribes to an Observable</b> and gives the latest emitted value directly to the template.",
          points: [
            "No need to call <code>subscribe()</code> manually; cleaner and shorter code.",
            "<b>Automatically unsubscribes</b> when the component is destroyed, preventing memory leaks.",
            "Works with Promises too, and works well with <code>OnPush</code> change detection.",
            "Each <code>| async</code> creates its own subscription; use <code>@if (… | async; as x)</code> to subscribe once and reuse the value.",
          ],
          compile: {
            title: "subscribe() vs async pipe",
            from: "Manual subscribe",
            to: "Async pipe",
            input: `users: User[] = [];
sub!: Subscription;

ngOnInit() {
  this.sub = this.service.getUsers()
    .subscribe(d => (this.users = d));
}
ngOnDestroy() {
  this.sub.unsubscribe();
}`,
            output: `users$ = inject(UserService).getUsers();

<!-- template -->
@if (users$ | async; as users) {
  @for (u of users; track u.id) {
    <li>{{ u.name }}</li>
  }
}`,
          },
        },
        {
          title: "constructor vs ngOnInit",
          summary: "Inject in one, load data in the other.",
          definition:
            "The <b>constructor</b> runs when the component class is created. <b>ngOnInit</b> is an Angular lifecycle hook that is called once after the component is initialized.",
          points: [
            "<b>constructor</b>: a TypeScript class feature; runs first; good for <b>injecting services</b>.",
            "<b>ngOnInit</b>: an Angular hook; good for <b>fetching API data</b> and subscribing to Observables.",
            "<code>@Input</code> values are <b>not available</b> in the constructor, but are available in <code>ngOnInit</code>.",
            "The component's view isn't ready in either; use <code>ngAfterViewInit</code> for <code>@ViewChild</code>.",
          ],
          example: `export class UserComponent implements OnInit {
  @Input() userId!: number;
  user?: User;

  constructor(private service: UserService) {
    console.log(this.userId);   // undefined: input not set yet
  }

  ngOnInit() {
    console.log(this.userId);   // 5: value from the parent
    this.service.getUser(this.userId).subscribe(u => (this.user = u));
  }
}`,
        },
      ],
    },
  ],
});
