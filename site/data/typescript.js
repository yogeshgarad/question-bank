// TypeScript tab.
// Item fields: title, summary, definition, points, diagram, compile, example.
(window.QB_SECTIONS = window.QB_SECTIONS || []).push({
  id: "typescript",
  label: "TypeScript",
  description: "Most important TypeScript interview questions with examples.",
  groups: [
    {
      title: "Top 10 TypeScript Questions",
      description: "Must-know questions for Angular / frontend interviews.",
      items: [
        // 1 ------------------------------------------------------------
        {
          title: "What is TypeScript and why use it?",
          summary: "Typed superset of JavaScript.",
          definition:
            "TypeScript is JavaScript plus static types. It is compiled (transpiled) to plain JavaScript; types are checked at build time and removed from the output.",
          points: [
            "<b>Catches errors early</b>: type mistakes show in the editor, not in production.",
            "<b>Better tooling</b>: autocomplete, refactoring, go-to-definition.",
            "<b>Readable, self-documenting code</b>: types describe the data shape.",
            "<b>Modern JS features</b> compiled down for older browsers.",
            "Types exist only at compile time; at runtime it's plain JavaScript.",
            "Angular is written in TypeScript and uses it by default.",
          ],
          compile: {
            title: "Types are erased on compile",
            from: "TypeScript (.ts)",
            to: "JavaScript (.js)",
            input: `function add(a: number, b: number): number {
  return a + b;
}
add(2, '3'); // ❌ compile error:
// Argument of type 'string' is not
// assignable to parameter of type 'number'`,
            output: `function add(a, b) {
  return a + b;
}`,
          },
        },
        // 2 ------------------------------------------------------------
        {
          title: "Interface vs Type alias",
          summary: "Two ways to describe a shape.",
          definition: "Both describe the shape of data. Prefer <code>interface</code> for object shapes, <code>type</code> for unions and combinations.",
          points: [
            "<b>interface</b>: objects/classes only; extended with <code>extends</code>; can be <b>merged</b> (declared twice).",
            "<b>type</b>: any type: unions, intersections, primitives, tuples, functions; combined with <code>&amp;</code>; cannot be redeclared.",
            "Classes can <code>implements</code> either.",
            "Rule: object models → interface; <code>'a' | 'b'</code> unions and utility combos → type.",
          ],
          example: `interface User { id: number; name: string; }
interface Admin extends User { role: 'admin'; }

interface User { email?: string; }   // ✔ declaration merging

type Status = 'active' | 'inactive';            // union: type only
type Point  = [number, number];                 // tuple
type AdminT = User & { role: 'admin' };         // intersection
type Handler = (e: Event) => void;              // function type`,
        },
        // 3 ------------------------------------------------------------
        {
          title: "any vs unknown vs never vs void",
          summary: "Special TypeScript types.",
          definition: "These special types control how strictly TypeScript checks a value.",
          points: [
            "<b>any</b>: turns type checking <b>off</b>; anything is allowed. Avoid it.",
            "<b>unknown</b>: type-safe <code>any</code>; must <b>narrow</b> (check the type) before use. API responses, <code>catch</code> errors.",
            "<b>void</b>: function returns nothing.",
            "<b>never</b>: value that never occurs: function that always throws or loops forever; exhaustive checks.",
          ],
          example: `let a: any = 'hi';
a.toFixed();            // ✔ compiles, ❌ crashes at runtime

let u: unknown = 'hi';
u.toUpperCase();        // ❌ compile error
if (typeof u === 'string') u.toUpperCase(); // ✔ after narrowing

function log(msg: string): void { console.log(msg); }

function fail(msg: string): never { throw new Error(msg); }`,
        },
        // 4 ------------------------------------------------------------
        {
          title: "What are Generics?",
          summary: "Reusable code that keeps the type.",
          definition:
            "Generics let a function, class or interface work with many types while keeping type safety. The type is a parameter, written <code>&lt;T&gt;</code>.",
          points: [
            "Avoids <code>any</code>: the output type follows the input type.",
            "<b>Constraints</b>: <code>&lt;T extends { id: number }&gt;</code> limits what T can be.",
            "<b>Defaults</b>: <code>&lt;T = string&gt;</code>.",
            "Used everywhere in Angular: <code>Observable&lt;User[]&gt;</code>, <code>http.get&lt;User&gt;()</code>, <code>EventEmitter&lt;string&gt;</code>.",
          ],
          example: `function first<T>(items: T[]): T {
  return items[0];
}
first([1, 2, 3]);      // number
first(['a', 'b']);     // string

// Generic interface
interface ApiResponse<T> {
  data: T;
  success: boolean;
}
const res: ApiResponse<User[]> = { data: [], success: true };

// Constraint
function getById<T extends { id: number }>(list: T[], id: number) {
  return list.find(x => x.id === id);
}

// Angular
this.http.get<User[]>('/api/users');`,
        },
        // 5 ------------------------------------------------------------
        {
          title: "Union, Intersection and Type Narrowing",
          summary: "A | B, A & B, and type guards.",
          definition:
            "A <b>union</b> (<code>A | B</code>) is one of several types; an <b>intersection</b> (<code>A &amp; B</code>) has all of them. <b>Narrowing</b> checks which type you actually have.",
          points: [
            "Narrow with <code>typeof</code> (primitives), <code>instanceof</code> (classes), <code>in</code> (property check).",
            "<b>Discriminated union</b>: a shared literal field like <code>kind</code> or <code>status</code> to switch on.",
            "<b>Custom type guard</b>: function returning <code>value is Type</code>.",
            "TypeScript knows the exact type inside each <code>if</code> / <code>case</code> branch.",
          ],
          example: `function format(value: string | number) {
  if (typeof value === 'string') return value.toUpperCase(); // string
  return value.toFixed(2);                                   // number
}

// Discriminated union
type Result =
  | { status: 'success'; data: User }
  | { status: 'error'; message: string };

function handle(r: Result) {
  switch (r.status) {
    case 'success': return r.data.name;   // r is the success type
    case 'error':   return r.message;     // r is the error type
  }
}

// Custom type guard
function isUser(x: unknown): x is User {
  return typeof x === 'object' && x !== null && 'id' in x;
}`,
        },
        // 6 ------------------------------------------------------------
        {
          title: "Utility Types",
          summary: "Partial, Pick, Omit, Record, Readonly…",
          definition: "Built-in generic types that create a new type from an existing one, so you don't repeat models.",
          points: [
            "<code>Partial&lt;T&gt;</code>: all properties optional. Update/patch payloads.",
            "<code>Required&lt;T&gt;</code>: all properties required.",
            "<code>Readonly&lt;T&gt;</code>: properties can't be changed. State objects.",
            "<code>Pick&lt;T, 'a' | 'b'&gt;</code>: keep only some properties.",
            "<code>Omit&lt;T, 'a'&gt;</code>: remove some properties. Create DTO without <code>id</code>.",
            "<code>Record&lt;K, V&gt;</code>: object with keys K and values V. Lookup maps.",
            "<code>ReturnType&lt;typeof fn&gt;</code>, <code>Exclude</code>, <code>Extract</code>, <code>NonNullable</code>.",
          ],
          example: `interface User { id: number; name: string; email: string; }

type UpdateUser = Partial<User>;          // { id?; name?; email? }
type UserCard   = Pick<User, 'name' | 'email'>;
type CreateUser = Omit<User, 'id'>;       // { name; email }
type FrozenUser = Readonly<User>;

const roles: Record<'admin' | 'user', string[]> = {
  admin: ['read', 'write'],
  user: ['read'],
};

function updateUser(id: number, changes: Partial<User>) { /* PATCH */ }
updateUser(1, { name: 'Yogesh' });  // ✔ only some fields`,
        },
        // 7 ------------------------------------------------------------
        {
          title: "Enums vs Union literal types",
          summary: "enum vs 'a' | 'b' vs as const.",
          definition: "Both represent a fixed set of values. Enums exist at runtime; literal unions are type-only.",
          points: [
            "<b>Numeric enum</b>: auto-numbers from 0; compiles to a JS object (extra code).",
            "<b>String enum</b>: readable values; good for API status codes.",
            "<b>Union literal</b> <code>'GET' | 'POST'</code>: zero runtime code; simple and often preferred.",
            "<b><code>as const</code></b>: makes an object readonly with literal types; gives runtime values plus a union type.",
          ],
          example: `enum Role { Admin, User }              // Admin = 0, User = 1
enum Status { Active = 'ACTIVE', Inactive = 'INACTIVE' }

type Method = 'GET' | 'POST' | 'PUT';  // no JS output
let m: Method = 'GET';
m = 'PATCH';                           // ❌ compile error

const COLORS = { primary: '#2563eb', danger: '#dc2626' } as const;
type ColorKey = keyof typeof COLORS;   // 'primary' | 'danger'`,
        },
        // 8 ------------------------------------------------------------
        {
          title: "Access modifiers, readonly and abstract classes",
          summary: "public, private, protected, readonly, abstract.",
          definition: "TypeScript adds access control and abstract classes on top of JavaScript classes.",
          points: [
            "<b>public</b> (default): accessible everywhere.",
            "<b>private</b>: only inside the class. <code>#field</code> is JS's runtime-private version.",
            "<b>protected</b>: inside the class and subclasses.",
            "<b>readonly</b>: set once (declaration or constructor), then can't change.",
            "<b>Parameter properties</b>: <code>constructor(private http: HttpClient)</code> declares and assigns in one line (common in Angular DI).",
            "<b>abstract</b> class: can't be instantiated; abstract methods must be implemented by subclasses.",
            "<b>interface vs abstract class</b>: interface = shape only; abstract class can have shared code.",
          ],
          example: `abstract class Shape {
  constructor(public readonly name: string) {}
  abstract area(): number;              // must be implemented
  describe() { return \`\${this.name}: \${this.area()}\`; }
}

class Circle extends Shape {
  private radius: number;
  constructor(r: number) {
    super('Circle');
    this.radius = r;
  }
  area() { return Math.PI * this.radius ** 2; }
}

const c = new Circle(2);
c.radius;          // ❌ private
c.name = 'x';      // ❌ readonly
new Shape('s');    // ❌ cannot create an abstract class`,
        },
        // 9 ------------------------------------------------------------
        {
          title: "keyof, typeof and Mapped types",
          summary: "Build types from other types.",
          definition: "Type operators that derive new types from existing values and types, keeping them in sync automatically.",
          points: [
            "<code>keyof T</code>: union of T's property names.",
            "<code>typeof value</code> (in a type position): the type of a JS value.",
            "<code>T[K]</code> (indexed access): type of property K.",
            "<b>Mapped type</b>: loop over keys to transform every property: <code>{ [K in keyof T]: … }</code>. This is how <code>Partial</code> and <code>Readonly</code> are built.",
          ],
          example: `interface User { id: number; name: string; }

type UserKeys = keyof User;         // 'id' | 'name'
type NameType = User['name'];       // string

const config = { api: '/api', retries: 3 };
type Config = typeof config;        // { api: string; retries: number }

// Type-safe property getter
function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
getProp({ id: 1, name: 'A' }, 'name');   // string
getProp({ id: 1, name: 'A' }, 'age');    // ❌ not a key

// Mapped type: how Partial works
type MyPartial<T> = { [K in keyof T]?: T[K] };`,
        },
        // 10 -----------------------------------------------------------
        {
          title: "Type assertion, non-null (!), ?. and ??",
          summary: "Working with uncertain and null values.",
          definition: "Ways to tell TypeScript more than it can infer, and to safely handle <code>null</code> / <code>undefined</code>.",
          points: [
            "<b>Type assertion</b> <code>value as Type</code>: \"trust me\"; no runtime check or conversion.",
            "<b>Non-null assertion</b> <code>value!</code>: says it's not null/undefined. Use rarely (e.g. <code>@ViewChild</code>, <code>@Input() x!</code>).",
            "<b>Optional chaining</b> <code>a?.b</code>: returns <code>undefined</code> instead of crashing if <code>a</code> is null.",
            "<b>Nullish coalescing</b> <code>a ?? b</code>: default only for <code>null/undefined</code> (unlike <code>||</code>, keeps <code>0</code> and <code>''</code>).",
            "<b>satisfies</b>: checks a value matches a type without widening it.",
            "<b>strict mode</b> (<code>strictNullChecks</code>): forces you to handle null. Keep it on.",
          ],
          example: `const input = document.getElementById('name') as HTMLInputElement;
input.value;

@Input() userId!: number;          // set by the parent, trust me

const city = user?.address?.city;   // undefined if any part is missing
const count = response.count ?? 0;  // 0 stays 0
const bad   = response.count || 10; // 0 becomes 10 ⚠

const routes = {
  home: '/home',
  user: '/user',
} satisfies Record<string, string>;`,
        },
      ],
    },
    // ==================================================================
    {
      title: "OOP Concepts in TypeScript",
      description: "Classes, objects and the 4 pillars: Encapsulation, Abstraction, Inheritance, Polymorphism.",
      diagram: `
<div class="dg">
  <div class="dg-steps">
    <div class="dg-step"><b>Encapsulation</b><small>hide data, expose methods<br><code>private</code>, getters/setters</small></div>
    <div class="dg-step"><b>Abstraction</b><small>show what, hide how<br><code>abstract</code>, <code>interface</code></small></div>
    <div class="dg-step"><b>Inheritance</b><small>reuse a parent class<br><code>extends</code>, <code>super</code></small></div>
    <div class="dg-step"><b>Polymorphism</b><small>same call, different behaviour<br>overriding, overloading</small></div>
  </div>
  <p class="dg-cap">Memory hook: <b>A PIE</b>: Abstraction, Polymorphism, Inheritance, Encapsulation.</p>
</div>`,
      items: [
        {
          title: "What is OOP? Class vs Object",
          summary: "Blueprint vs instance.",
          definition:
            "Object-Oriented Programming organises code into <b>objects</b> that bundle data (properties) and behaviour (methods). A <b>class</b> is the blueprint; an <b>object</b> is an instance created from it with <code>new</code>.",
          points: [
            "<b>Class</b>: template defining properties, constructor and methods.",
            "<b>Object</b>: real instance with its own values.",
            "<b>Constructor</b>: runs once on <code>new</code>; sets initial state.",
            "<b>static</b> members belong to the class, not each object.",
            "In Angular, every component, service, pipe and directive is a class.",
          ],
          example: `class Car {
  static wheels = 4;                     // shared by all cars

  constructor(public brand: string, public speed = 0) {}

  accelerate(by: number) {
    this.speed += by;
    return \`\${this.brand} at \${this.speed} km/h\`;
  }
}

const c1 = new Car('Tata');   // object 1
const c2 = new Car('Honda');  // object 2, own values
c1.accelerate(40);            // 'Tata at 40 km/h'
Car.wheels;                   // 4 (on the class)`,
        },
        {
          title: "Encapsulation",
          summary: "Hide internal data; expose safe methods.",
          definition:
            "Encapsulation bundles data with the methods that use it and <b>restricts direct access</b> to that data, so it can only change in controlled ways.",
          points: [
            "Make fields <code>private</code> (or <code>#private</code> for runtime privacy).",
            "Expose behaviour through public methods or <code>get</code> / <code>set</code> accessors.",
            "Validation lives in one place, so the object can't get into an invalid state.",
            "Angular example: a service keeps a <code>private</code> <code>BehaviorSubject</code> and exposes only <code>asObservable()</code>.",
          ],
          example: `class BankAccount {
  private balance = 0;

  deposit(amount: number) {
    if (amount <= 0) throw new Error('Invalid amount');
    this.balance += amount;
  }

  get currentBalance(): number {   // read-only access
    return this.balance;
  }
}

const acc = new BankAccount();
acc.deposit(500);
acc.currentBalance;   // 500
acc.balance = 1e6;    // ❌ private: can't bypass the rules`,
        },
        {
          title: "Abstraction",
          summary: "Show what it does, hide how.",
          definition:
            "Abstraction exposes only the essential operations and hides the implementation details. The caller knows <i>what</i> it can do, not <i>how</i>.",
          points: [
            "<b>interface</b>: pure contract, no code.",
            "<b>abstract class</b>: contract plus shared code; cannot be instantiated.",
            "Code depends on the abstraction, so implementations can be swapped (e.g. mock in tests).",
            "Encapsulation hides <b>data</b>; abstraction hides <b>complexity</b>.",
          ],
          example: `interface PaymentGateway {
  pay(amount: number): Promise<boolean>;   // what, not how
}

class RazorpayGateway implements PaymentGateway {
  async pay(amount: number) {
    // API keys, HTTP calls, retries: hidden here
    return true;
  }
}

class CheckoutService {
  constructor(private gateway: PaymentGateway) {}  // depends on the contract
  checkout(total: number) { return this.gateway.pay(total); }
}`,
        },
        {
          title: "Inheritance",
          summary: "Child class reuses a parent class.",
          definition:
            "Inheritance lets a child class get the properties and methods of a parent class using <code>extends</code>, and add or change behaviour. It models an <b>is-a</b> relationship.",
          points: [
            "<code>extends</code>: inherit from one parent class (single inheritance).",
            "<code>super(...)</code>: call the parent constructor; must come before using <code>this</code>.",
            "<code>super.method()</code>: call the parent's version of a method.",
            "<code>protected</code> members are visible to child classes.",
            "A class can <code>implements</code> many interfaces (the way to get multiple contracts).",
            "Angular: a <code>BaseComponent</code> with shared unsubscribe logic.",
          ],
          example: `class Employee {
  constructor(public name: string, protected salary: number) {}
  getDetails() { return \`\${this.name} earns \${this.salary}\`; }
}

class Manager extends Employee {
  constructor(name: string, salary: number, private teamSize: number) {
    super(name, salary);                       // parent constructor
  }
  getDetails() {
    return \`\${super.getDetails()}, leads \${this.teamSize}\`;
  }
}

new Manager('Yogesh', 90000, 8).getDetails();
// 'Yogesh earns 90000, leads 8'`,
        },
        {
          title: "Polymorphism",
          summary: "Same method, different behaviour.",
          definition:
            "Polymorphism means \"many forms\": the same method call behaves differently depending on the object. In TypeScript it comes from <b>method overriding</b> (runtime) and <b>function overloading</b> (compile-time signatures).",
          points: [
            "<b>Overriding</b>: child redefines a parent method; the object's real type decides which runs.",
            "<code>override</code> keyword (with <code>noImplicitOverride</code>) catches typos in overridden names.",
            "<b>Overloading</b>: several signatures, one implementation that checks the arguments.",
            "Works with interfaces too: many classes implement the same method differently.",
          ],
          example: `// Overriding
abstract class Notifier {
  abstract send(msg: string): string;
}
class EmailNotifier extends Notifier {
  override send(msg: string) { return \`Email: \${msg}\`; }
}
class SmsNotifier extends Notifier {
  override send(msg: string) { return \`SMS: \${msg}\`; }
}

const list: Notifier[] = [new EmailNotifier(), new SmsNotifier()];
list.forEach(n => console.log(n.send('Hi')));   // Email: Hi, SMS: Hi

// Overloading
function format(value: number): string;
function format(value: Date): string;
function format(value: number | Date): string {
  return value instanceof Date ? value.toDateString() : value.toFixed(2);
}`,
        },
        {
          title: "Interface vs Abstract class",
          summary: "When to use which.",
          definition: "Both define a contract. Choose based on whether you need shared code and runtime presence.",
          points: [
            "<b>Interface</b>: shape only, no code; a class can implement <b>many</b>; removed at compile time.",
            "<b>Abstract class</b>: can have code, constructor, fields and access modifiers; a class extends only <b>one</b>; exists at runtime.",
            "Use interface for models and contracts (<code>User</code>, <code>OnInit</code>).",
            "Use abstract class when subclasses share real logic (base repository, base component).",
            "Angular DI can't inject an interface as a token (it's erased); use an abstract class or <code>InjectionToken</code>.",
          ],
          example: `interface Loggable { log(): void; }
interface Serializable { toJSON(): string; }

class Order implements Loggable, Serializable {   // many interfaces
  log() { console.log('order'); }
  toJSON() { return '{}'; }
}

abstract class BaseRepo<T> {
  protected items: T[] = [];
  getAll() { return this.items; }                 // shared code
  abstract validate(item: T): boolean;
}
class UserRepo extends BaseRepo<User> {           // only one parent
  validate(u: User) { return !!u.name; }
}`,
        },
        {
          title: "Composition vs Inheritance",
          summary: "has-a vs is-a.",
          definition:
            "<b>Inheritance</b> is an is-a relationship (Manager is an Employee). <b>Composition</b> is a has-a relationship: a class holds other objects and delegates work to them.",
          points: [
            "Prefer composition: more flexible, avoids deep, fragile class hierarchies.",
            "Swap parts at runtime or in tests (inject a different logger).",
            "Angular DI is composition: components <b>have</b> services injected.",
            "Use inheritance only for a true is-a with shared behaviour.",
          ],
          example: `class Logger   { log(m: string) { console.log(m); } }
class HttpApi  { get(url: string) { return fetch(url); } }

class UserService {
  constructor(private api: HttpApi, private logger: Logger) {}  // has-a
  async load() {
    this.logger.log('Loading users');
    return this.api.get('/api/users');
  }
}`,
        },
        {
          title: "SOLID principles",
          summary: "5 rules for maintainable OOP design.",
          definition: "Five design principles that keep classes small, flexible and easy to test.",
          points: [
            "<b>S</b>ingle Responsibility: a class has one reason to change. Component shows UI; service fetches data.",
            "<b>O</b>pen/Closed: open for extension, closed for modification. Add a new class instead of editing <code>if/else</code> chains.",
            "<b>L</b>iskov Substitution: a subclass can replace its parent without breaking behaviour.",
            "<b>I</b>nterface Segregation: many small interfaces beat one big one.",
            "<b>D</b>ependency Inversion: depend on abstractions, not concrete classes. Angular DI.",
          ],
          example: `// Open/Closed + Dependency Inversion
interface Discount { apply(total: number): number; }

class FestiveDiscount implements Discount { apply(t: number) { return t * 0.9; } }
class NoDiscount      implements Discount { apply(t: number) { return t; } }

class Billing {
  constructor(private discount: Discount) {}      // depends on abstraction
  total(amount: number) { return this.discount.apply(amount); }
}
// New discount = new class; Billing never changes`,
        },
      ],
    },
  ],
});
