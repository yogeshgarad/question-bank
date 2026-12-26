// Coding tab > Angular coding. Same item format as coding-javascript.js.
// Imports are left out of the solutions to keep them short.
window.QB_SECTIONS.find((s) => s.id === "coding").tabs.push({
  id: "angular",
  label: "Angular Coding",
  description: "Small features interviewers ask you to build live. Standalone components, signals and the new control flow (Angular 17+). Imports are left out to keep the code short.",
  groups: [
    {
      title: "Components and State",
      description: "Common first tasks in a live coding round.",
      items: [
        {
          title: "Counter with Signals",
          summary: "Increment, decrement, reset.",
          definition: "Build a counter with +, - and Reset buttons. It must not go below 0. Also show the doubled value.",
          example: `Count: 3   Double: 6
[ + ]  [ - ]  [ Reset ]`,
          solution: `@Component({
  selector: 'app-counter',
  template: \`
    <p>Count: {{ count() }}  Double: {{ double() }}</p>
    <button (click)="increment()">+</button>
    <button (click)="decrement()" [disabled]="count() === 0">-</button>
    <button (click)="reset()">Reset</button>
  \`,
})
export class Counter {
  count = signal(0);
  double = computed(() => this.count() * 2);

  increment() { this.count.update((c) => c + 1); }
  decrement() { this.count.update((c) => Math.max(0, c - 1)); }
  reset() { this.count.set(0); }
}`,
          points: ["<code>set()</code> gives a new value; <code>update()</code> uses the old value.", "<code>computed()</code> recalculates only when <code>count</code> changes."],
        },
        {
          title: "Todo List",
          summary: "Add, toggle, delete.",
          definition: "Build a todo list: add an item, mark it done, delete it, and show how many are left.",
          example: `[ Learn RxJS      ] [ Add ]
[x] Learn Angular   Delete
[ ] Learn RxJS      Delete
1 left`,
          solution: `interface Todo { id: number; text: string; done: boolean; }

@Component({
  selector: 'app-todo',
  template: \`
    <input #box (keyup.enter)="add(box.value); box.value = ''" />
    <button (click)="add(box.value); box.value = ''">Add</button>
    <ul>
      @for (todo of todos(); track todo.id) {
        <li>
          <input type="checkbox" [checked]="todo.done" (change)="toggle(todo.id)" />
          {{ todo.text }}
          <button (click)="remove(todo.id)">Delete</button>
        </li>
      } @empty {
        <li>No todos yet</li>
      }
    </ul>
    <p>{{ left() }} left</p>
  \`,
})
export class TodoList {
  todos = signal<Todo[]>([]);
  left = computed(() => this.todos().filter((t) => !t.done).length);
  private nextId = 1;

  add(text: string) {
    if (!text.trim()) return;
    this.todos.update((list) => [...list, { id: this.nextId++, text: text.trim(), done: false }]);
  }
  toggle(id: number) {
    this.todos.update((list) => list.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }
  remove(id: number) {
    this.todos.update((list) => list.filter((t) => t.id !== id));
  }
}`,
          points: ["Always create a <b>new array</b> (spread, <code>map</code>, <code>filter</code>); <code>push()</code> on the same array does not notify the signal.", "<code>track todo.id</code> lets Angular reuse the existing rows."],
        },
        {
          title: "Parent-Child Communication",
          summary: "Pass data down, send events up.",
          definition: "Show a list of products from a parent. Each product is a child component with an Add button that tells the parent which product was added.",
          example: `Phone  [ Add ]
Laptop [ Add ]
Added: Phone`,
          solution: `interface Product { id: number; name: string; }

@Component({
  selector: 'app-product',
  template: \`
    {{ product().name }}
    <button (click)="added.emit(product())">Add</button>
  \`,
})
export class ProductItem {
  product = input.required<Product>();
  added = output<Product>();
}

@Component({
  selector: 'app-products',
  imports: [ProductItem],
  template: \`
    @for (p of products; track p.id) {
      <app-product [product]="p" (added)="onAdded($event)" />
    }
    <p>Added: {{ last() }}</p>
  \`,
})
export class Products {
  products: Product[] = [{ id: 1, name: 'Phone' }, { id: 2, name: 'Laptop' }];
  last = signal('');

  onAdded(p: Product) { this.last.set(p.name); }
}`,
          points: ["<code>input()</code> and <code>output()</code> are the modern form of <code>@Input()</code> and <code>@Output()</code>.", "Older code: <code>@Output() added = new EventEmitter&lt;Product&gt;();</code>"],
        },
        {
          title: "Search and Pagination Table",
          summary: "Filter and page a list.",
          definition: "Show users in a table with a search box and Previous/Next buttons, 5 per page. A new search must go back to page 1.",
          example: `Search: [ a ]
Amit
Raj
< Prev   Page 1 of 3   Next >`,
          solution: `interface User { id: number; name: string; }

@Component({
  selector: 'app-user-table',
  template: \`
    <input #box placeholder="Search" (input)="onSearch(box.value)" />
    <table>
      @for (u of pageItems(); track u.id) {
        <tr><td>{{ u.name }}</td></tr>
      } @empty {
        <tr><td>No users found</td></tr>
      }
    </table>
    <button [disabled]="page() === 1" (click)="go(-1)">Prev</button>
    Page {{ page() }} of {{ totalPages() }}
    <button [disabled]="page() === totalPages()" (click)="go(1)">Next</button>
  \`,
})
export class UserTable {
  users = input<User[]>([]);
  search = signal('');
  page = signal(1);
  readonly size = 5;

  filtered = computed(() =>
    this.users().filter((u) => u.name.toLowerCase().includes(this.search().toLowerCase()))
  );
  totalPages = computed(() => Math.max(1, Math.ceil(this.filtered().length / this.size)));
  pageItems = computed(() => {
    const start = (this.page() - 1) * this.size;
    return this.filtered().slice(start, start + this.size);
  });

  onSearch(text: string) {
    this.search.set(text);
    this.page.set(1);
  }
  go(step: number) { this.page.update((p) => p + step); }
}`,
          points: ["Order matters: <b>filter first, then slice</b>.", "For large data, say you would do the paging on the server."],
        },
        {
          title: "Countdown Timer",
          summary: "Start, stop and clean up.",
          definition: "Build a 60-second countdown with Start and Stop. It stops at 0 and must not keep running after the user leaves the page.",
          example: `Time left: 42
[ Start ]  [ Stop ]`,
          solution: `@Component({
  selector: 'app-timer',
  template: \`
    <p>Time left: {{ left() }}</p>
    <button (click)="start()">Start</button>
    <button (click)="stop()">Stop</button>
  \`,
})
export class Timer implements OnDestroy {
  left = signal(60);
  private id?: ReturnType<typeof setInterval>;

  start() {
    this.stop();                       // avoid two timers on a double click
    this.id = setInterval(() => {
      this.left.update((v) => Math.max(0, v - 1));
      if (this.left() === 0) this.stop();
    }, 1000);
  }
  stop() { clearInterval(this.id); }

  ngOnDestroy() { this.stop(); }
}`,
          points: ["Clearing the timer in <code>ngOnDestroy</code> is what the interviewer is looking for.", "RxJS version: <code>interval(1000)</code> with <code>takeUntilDestroyed()</code>."],
        },
        {
          title: "Shared Cart Service",
          summary: "Share data between components.",
          definition: "Share a cart between a product page and a header that are not parent and child. The header must show the live item count.",
          example: `Header:  Cart (2)
Product: [ Add to cart ]`,
          solution: `interface Item { id: number; name: string; price: number; }

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly _items = signal<Item[]>([]);
  readonly items = this._items.asReadonly();
  readonly count = computed(() => this._items().length);
  readonly total = computed(() => this._items().reduce((sum, i) => sum + i.price, 0));

  add(item: Item) { this._items.update((list) => [...list, item]); }
  clear() { this._items.set([]); }
}

@Component({ selector: 'app-header', template: \`Cart ({{ cart.count() }})\` })
export class Header {
  cart = inject(CartService);
}`,
          points: ["The writable signal is private, so only the service can change it.", "RxJS version: a private <code>BehaviorSubject</code> exposed with <code>asObservable()</code>."],
        },
      ],
    },
    {
      title: "API Calls and RxJS",
      description: "Loading data the right way.",
      items: [
        {
          title: "Fetch a List with Loading and Error",
          summary: "HttpClient with three states.",
          definition: "Load users from an API. Show a loading message, the list, or an error message.",
          example: `Loading...
-> list of users
-> or "Could not load users"`,
          solution: `interface User { id: number; name: string; }

@Injectable({ providedIn: 'root' })
export class UserService {
  private http = inject(HttpClient);
  getUsers() { return this.http.get<User[]>('/api/users'); }
}

@Component({
  selector: 'app-users',
  template: \`
    @if (loading()) {
      <p>Loading...</p>
    } @else if (error()) {
      <p>{{ error() }}</p>
    } @else {
      @for (u of users(); track u.id) { <p>{{ u.name }}</p> }
    }
  \`,
})
export class Users implements OnInit {
  private service = inject(UserService);
  users = signal<User[]>([]);
  loading = signal(true);
  error = signal('');

  ngOnInit() {
    this.service.getUsers()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (data) => this.users.set(data),
        error: () => this.error.set('Could not load users'),
      });
  }
}`,
          points: ["Keep the HTTP call in a <b>service</b>, not in the component.", "<code>finalize</code> runs on both success and error.", "The app needs <code>provideHttpClient()</code> in <code>app.config.ts</code>."],
        },
        {
          title: "Search Box with Debounce",
          summary: "debounceTime + switchMap.",
          definition: "Call the search API while the user types, but not on every key, and never show an old result over a new one.",
          example: `types "ang" quickly -> one call: /api/search?q=ang`,
          solution: `interface Product { id: number; name: string; }

@Component({
  selector: 'app-search',
  imports: [ReactiveFormsModule],
  template: \`
    <input [formControl]="search" placeholder="Search" />
    @for (p of results(); track p.id) { <p>{{ p.name }}</p> }
  \`,
})
export class Search {
  private http = inject(HttpClient);
  search = new FormControl('', { nonNullable: true });

  results = toSignal(
    this.search.valueChanges.pipe(
      debounceTime(300),
      map((text) => text.trim()),
      distinctUntilChanged(),
      switchMap((q) =>
        q
          ? this.http.get<Product[]>('/api/search', { params: { q } }).pipe(
              catchError(() => of([] as Product[]))
            )
          : of([] as Product[])
      )
    ),
    { initialValue: [] as Product[] }
  );
}`,
          points: ["<code>debounceTime</code>: wait until typing stops. <code>distinctUntilChanged</code>: skip the same text.", "<code>switchMap</code>: cancels the previous request.", "<code>catchError</code> goes <b>inside</b> <code>switchMap</code>, otherwise one failed call stops the search for good."],
        },
        {
          title: "HTTP Interceptor",
          summary: "Add the token, handle 401.",
          definition: "Add the JWT token to every request, and send the user to login when the API returns 401.",
          example: `Authorization: Bearer <token>`,
          solution: `export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const token = localStorage.getItem('token');

  const authReq = token
    ? req.clone({ setHeaders: { Authorization: 'Bearer ' + token } })
    : req;

  return next(authReq).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status === 401) router.navigate(['/login']);
      return throwError(() => err);
    })
  );
};

// app.config.ts
export const providers = [
  provideHttpClient(withInterceptors([authInterceptor])),
];`,
          points: ["Requests are immutable, so use <code>clone()</code>.", "Rethrow the error so the component can still handle it.", "<code>localStorage</code> can be read by injected scripts (XSS); an HttpOnly cookie is safer."],
        },
        {
          title: "Route Guard",
          summary: "Block pages without login.",
          definition: "Protect the dashboard route. Send users who are not logged in to the login page, and remember the page they wanted.",
          example: `/dashboard -> /login?returnUrl=%2Fdashboard`,
          solution: `export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  return auth.isLoggedIn()
    ? true
    : router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
};

export const routes: Routes = [
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./dashboard').then((m) => m.Dashboard),
  },
];`,
          points: ["Return a <code>UrlTree</code> instead of calling <code>navigate()</code> and returning false.", "A guard only protects the screen; the <b>API must check access too</b>."],
        },
      ],
    },
    {
      title: "Forms, Pipes and Directives",
      description: "Reactive forms are asked very often.",
      items: [
        {
          title: "Login Form with Validation",
          summary: "Reactive form basics.",
          definition: "Build a login form: valid email, password of at least 6 characters, error messages, and a disabled button while the form is invalid.",
          example: `Email    [ abc ]     Enter a valid email
Password [ *** ]     Minimum 6 characters
[ Login ] (disabled)`,
          solution: `@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  template: \`
    <form [formGroup]="form" (ngSubmit)="submit()">
      <input formControlName="email" placeholder="Email" />
      @if (email.touched && email.invalid) { <small>Enter a valid email</small> }

      <input type="password" formControlName="password" placeholder="Password" />
      @if (password.touched && password.hasError('minlength')) {
        <small>Minimum 6 characters</small>
      }

      <button [disabled]="form.invalid">Login</button>
    </form>
  \`,
})
export class Login {
  private fb = inject(NonNullableFormBuilder);

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  get email() { return this.form.controls.email; }
  get password() { return this.form.controls.password; }

  submit() {
    if (this.form.invalid) return;
    console.log(this.form.getRawValue());
  }
}`,
          points: ["Show errors only after the field is <code>touched</code>.", "Import <code>ReactiveFormsModule</code>, a common mistake to forget."],
        },
        {
          title: "Custom Validator: Password Match",
          summary: "Compare two fields.",
          definition: "Show an error when Password and Confirm Password are different.",
          example: `password: 'abc123', confirm: 'abc124' -> { mismatch: true }`,
          solution: `export const passwordMatch: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
  const password = group.get('password')?.value;
  const confirm = group.get('confirm')?.value;
  return password === confirm ? null : { mismatch: true };
};

export const form = new FormGroup(
  {
    password: new FormControl('', Validators.required),
    confirm: new FormControl('', Validators.required),
  },
  { validators: passwordMatch }
);

// template:
// @if (form.hasError('mismatch') && form.controls.confirm.touched) {
//   <small>Passwords do not match</small>
// }`,
          points: ["Return <code>null</code> when valid, an error object when invalid.", "It compares two fields, so put it on the <b>group</b>, not on one control."],
        },
        {
          title: "Dynamic Form with FormArray",
          summary: "Add and remove fields.",
          definition: "Let the user add and remove any number of skills in a form.",
          example: `Skill [ Angular ] Remove
Skill [ RxJS    ] Remove
[ Add skill ]`,
          solution: `@Component({
  selector: 'app-skills',
  imports: [ReactiveFormsModule],
  template: \`
    <form [formGroup]="form">
      <div formArrayName="skills">
        @for (skill of skills.controls; track skill; let i = $index) {
          <div>
            <input [formControlName]="i" />
            <button type="button" (click)="remove(i)">Remove</button>
          </div>
        }
      </div>
      <button type="button" (click)="add()">Add skill</button>
    </form>
  \`,
})
export class Skills {
  private fb = inject(NonNullableFormBuilder);
  form = this.fb.group({ skills: this.fb.array([this.newSkill()]) });

  get skills() { return this.form.controls.skills; }
  newSkill() { return this.fb.control('', Validators.required); }
  add() { this.skills.push(this.newSkill()); }
  remove(i: number) { this.skills.removeAt(i); }
}`,
          points: ["<code>FormArray</code> is for a list of controls when the number is not fixed.", "Use <code>type=\"button\"</code>, otherwise the button submits the form."],
        },
        {
          title: "Custom Pipe: Truncate",
          summary: "Shorten long text.",
          definition: "Write a pipe that cuts long text and adds dots. The length should be configurable.",
          example: `{{ 'Learn Angular daily' | truncate: 13 }}   ->   Learn Angular...`,
          solution: `@Pipe({ name: 'truncate' })
export class TruncatePipe implements PipeTransform {
  transform(value: string | null | undefined, limit = 20): string {
    if (!value) return '';
    return value.length > limit ? value.slice(0, limit) + '...' : value;
  }
}`,
          points: ["Handle <code>null</code>: API data may not have arrived yet.", "Pipes are pure by default, so this runs only when the input changes."],
        },
        {
          title: "Custom Directive: Highlight",
          summary: "Change colour on hover.",
          definition: "Write a directive that highlights an element on mouse hover, with a configurable colour.",
          example: `<p appHighlight="lightblue">Hover me</p>`,
          solution: `@Directive({
  selector: '[appHighlight]',
  host: {
    '[style.backgroundColor]': 'active() ? (appHighlight() || "yellow") : null',
    '(mouseenter)': 'active.set(true)',
    '(mouseleave)': 'active.set(false)',
  },
})
export class HighlightDirective {
  appHighlight = input('');
  active = signal(false);
}`,
          points: ["This is an <b>attribute directive</b>: it changes how an element looks.", "Older code does the same with <code>@HostListener</code> and <code>@HostBinding</code>."],
        },
      ],
    },
  ],
});
