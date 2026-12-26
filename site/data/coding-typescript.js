// Coding tab > TypeScript coding. Same item format as coding-javascript.js.
// In examples, "// Error" marks a line that TypeScript must reject.
window.QB_SECTIONS.find((s) => s.id === "coding").tabs.push({
  id: "typescript",
  label: "TypeScript Coding",
  description: "TypeScript questions asked in coding rounds: generics, utility types, narrowing, typed classes and fixing compile errors. Assumes strict mode.",
  groups: [
    {
      title: "Generics and Typed Functions",
      description: "Write the function and get the types right.",
      items: [
        {
          title: "Generic First Element",
          summary: "Your first generic function.",
          definition: "Write a function that returns the first item of any array and keeps the item's type. Do not use <code>any</code>.",
          example: `first([10, 20]);   // 10
first(['a', 'b']); // 'a'
first([]);         // undefined`,
          solution: `function first<T>(items: T[]): T | undefined {
  return items[0];
}`,
          points: [
            "<code>T</code> is filled in from the argument, so you do not write <code>first&lt;number&gt;(...)</code>.",
            "Return <code>T | undefined</code> because the array can be empty.",
            "With <code>any</code> the caller would lose type checking on the result.",
          ],
        },
        {
          title: "Safe Property Getter",
          summary: "keyof with generics. Very common.",
          definition: "Write <code>getProp(obj, key)</code> that only accepts keys that exist on the object and returns the correct type.",
          example: `const user = { name: 'Amit', age: 28 };

getProp(user, 'name'); // 'Amit'
getProp(user, 'age');  // 28
getProp(user, 'city'); // Error: 'city' is not a key`,
          solution: `function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}`,
          points: [
            "<code>keyof T</code> is a union of the keys: <code>'name' | 'age'</code>.",
            "<code>K extends keyof T</code> allows only those keys.",
            "<code>T[K]</code> is the type of that one property, so <code>'age'</code> returns a number.",
          ],
        },
        {
          title: "Generic Constraint",
          summary: "Accept only values that have a length.",
          definition: "Write <code>longest(a, b)</code> that returns the longer value. It should work for strings and arrays, but not numbers.",
          example: `longest('angular', 'react'); // 'angular'
longest([1], [1, 2, 3]);     // [1, 2, 3]
longest(10, 20);             // Error: number has no length`,
          solution: `function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}`,
          points: [
            "<code>T extends { length: number }</code> means \"any type that has a numeric length\".",
            "Without the constraint, <code>a.length</code> is a compile error.",
          ],
        },
        {
          title: "Typed Group By",
          summary: "Group objects by a field.",
          definition: "Write a typed <code>groupBy</code> that takes an array and a function that returns the group name.",
          example: `const staff = [
  { name: 'Amit', dept: 'IT' },
  { name: 'Neha', dept: 'HR' },
  { name: 'Ravi', dept: 'IT' },
];

groupBy(staff, (p) => p.dept);
// IT: Amit, Ravi   HR: Neha`,
          solution: `function groupBy<T, K extends string>(
  items: T[],
  getKey: (item: T) => K
): Partial<Record<K, T[]>> {
  const result: Partial<Record<K, T[]>> = {};
  for (const item of items) {
    const key = getKey(item);
    const group: T[] = result[key] ?? [];
    group.push(item);
    result[key] = group;
  }
  return result;
}`,
          points: [
            "<code>Record&lt;K, T[]&gt;</code> means \"an object with K keys and arrays of T as values\".",
            "<code>Partial</code> is honest: a group may not exist, so the caller must check for <code>undefined</code>.",
          ],
        },
        {
          title: "Typed Debounce",
          summary: "Keep the original function's arguments.",
          definition: "Write <code>debounce</code> so the returned function accepts the same arguments as the original one.",
          example: `const search = debounce((text: string) => console.log(text), 300);

search('ang');
search('angular'); // logs only 'angular'
search(123);       // Error: number is not a string`,
          solution: `function debounce<A extends unknown[]>(
  fn: (...args: A) => void,
  delay: number
): (...args: A) => void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  return (...args: A) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}`,
          points: [
            "<code>A extends unknown[]</code> captures all the arguments as a tuple, here <code>[text: string]</code>.",
            "<code>ReturnType&lt;typeof setTimeout&gt;</code> works in both the browser and Node.",
          ],
        },
        {
          title: "Function Overloads",
          summary: "Different input, different return type.",
          definition: "Write <code>double</code>: a number returns a number, a string returns the string repeated twice.",
          example: `double(5);    // 10
double('ab'); // 'abab'
double(true); // Error: no matching overload`,
          solution: `function double(value: number): number;
function double(value: string): string;
function double(value: number | string): number | string {
  return typeof value === 'number' ? value * 2 : value + value;
}`,
          points: [
            "The first two lines are what callers see. The last one is the real code.",
            "With only a union, the result would be <code>number | string</code> and the caller would have to check it.",
          ],
        },
        {
          title: "Generic API Function",
          summary: "Type the response of fetch.",
          definition: "Write a reusable <code>getJson</code> function that returns typed data and throws when the request fails.",
          example: `interface User { id: number; name: string; }

async function showUser() {
  const user = await getJson<User>('/api/users/1');
  console.log(user.name); // typed as string
}`,
          solution: `async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error('Request failed: ' + res.status);
  }
  return res.json() as Promise<T>;
}`,
          points: [
            "An async function always returns <code>Promise&lt;T&gt;</code>.",
            "<code>fetch</code> does not throw on 404 or 500, so check <code>res.ok</code>.",
            "<b>Good to mention:</b> <code>T</code> is only a promise to the compiler. It does not check the real data at runtime.",
          ],
        },
      ],
    },
    {
      title: "Build the Utility Types",
      description: "\"Write your own Partial\" style questions. These test mapped and conditional types.",
      items: [
        {
          title: "MyPartial and MyRequired",
          summary: "Make all fields optional or required.",
          definition: "Write your own <code>Partial</code> and <code>Required</code>.",
          example: `interface User { id: number; name: string; email?: string; }

const changes: MyPartial<User> = { name: 'Neha' };
const full: MyRequired<User> = { id: 1, name: 'Neha', email: 'n@test.com' };`,
          solution: `type MyPartial<T> = {
  [K in keyof T]?: T[K];
};

type MyRequired<T> = {
  [K in keyof T]-?: T[K];
};`,
          points: [
            "<code>[K in keyof T]</code> loops over every key. This is a <b>mapped type</b>.",
            "<code>?</code> adds optional and <code>-?</code> removes it.",
            "<b>Use:</b> <code>Partial</code> for update (PATCH) requests.",
          ],
        },
        {
          title: "MyReadonly and DeepReadonly",
          summary: "Block changes, also in nested objects.",
          definition: "Write your own <code>Readonly</code>. Then write a deep version that also protects nested objects.",
          example: `interface Config { url: string; auth: { token: string }; }

declare const a: MyReadonly<Config>;
a.auth.token = 'x'; // allowed, only the top level is readonly

declare const b: DeepReadonly<Config>;
b.auth.token = 'x'; // Error: token is readonly`,
          solution: `type MyReadonly<T> = {
  readonly [K in keyof T]: T[K];
};

type DeepReadonly<T> = T extends (...args: any[]) => unknown
  ? T
  : T extends object
    ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
    : T;`,
          points: [
            "The built-in <code>Readonly</code> is shallow.",
            "The deep version calls itself for objects, and leaves functions and primitives as they are.",
            "It is a compile-time check only. <code>Object.freeze</code> protects at runtime.",
          ],
        },
        {
          title: "MyPick and MyOmit",
          summary: "Keep or remove some fields.",
          definition: "Write your own <code>Pick</code> and <code>Omit</code>.",
          example: `interface User { id: number; name: string; password: string; }

const card: MyPick<User, 'id' | 'name'> = { id: 1, name: 'Amit' };
const safe: MyOmit<User, 'password'> = { id: 1, name: 'Amit' };`,
          solution: `type MyPick<T, K extends keyof T> = {
  [P in K]: T[P];
};

type MyOmit<T, K extends keyof T> = {
  [P in keyof T as P extends K ? never : P]: T[P];
};`,
          points: [
            "Pick loops only over the keys you pass.",
            "Omit loops over all keys and drops one by turning it into <code>never</code>.",
            "Short version: <code>type MyOmit&lt;T, K extends keyof T&gt; = Pick&lt;T, Exclude&lt;keyof T, K&gt;&gt;</code>.",
          ],
        },
        {
          title: "MyExclude and MyExtract",
          summary: "Filter a union.",
          definition: "Write your own <code>Exclude</code> and <code>Extract</code>.",
          example: `type Status = 'new' | 'active' | 'closed';

const open: MyExclude<Status, 'closed'> = 'active';
const done: MyExtract<Status, 'closed'> = 'closed';`,
          solution: `type MyExclude<T, U> = T extends U ? never : T;

type MyExtract<T, U> = T extends U ? T : never;`,
          points: [
            "A conditional type checks each union member one by one.",
            "<code>never</code> disappears from a union, so that member is removed.",
          ],
        },
        {
          title: "MyReturnType",
          summary: "Get a function's return type with infer.",
          definition: "Write your own <code>ReturnType</code>.",
          example: `function createUser() {
  return { id: 1, name: 'Amit' };
}

type User = MyReturnType<typeof createUser>;
const u: User = { id: 2, name: 'Neha' };`,
          solution: `type MyReturnType<T extends (...args: any[]) => unknown> =
  T extends (...args: any[]) => infer R ? R : never;`,
          points: [
            "<code>infer R</code> means \"work out this type and call it R\".",
            "Use <code>typeof createUser</code>, because the type needs a function type and not the function value.",
          ],
        },
        {
          title: "Unwrap a Promise",
          summary: "Write your own Awaited.",
          definition: "Write a type that returns the value type inside a Promise, even when Promises are nested.",
          example: `const a: MyAwaited<Promise<string>> = 'done';
const b: MyAwaited<Promise<Promise<number>>> = 5;
const c: MyAwaited<boolean> = true;`,
          solution: `type MyAwaited<T> = T extends Promise<infer U> ? MyAwaited<U> : T;`,
          points: [
            "If T is a Promise, take the inner type and check again. If not, return T.",
            "<b>Use:</b> <code>Awaited&lt;ReturnType&lt;typeof loadUser&gt;&gt;</code> gives the data type of an async function.",
          ],
        },
        {
          title: "Make Only Some Fields Optional",
          summary: "Practical: id is optional on create.",
          definition: "Write <code>PartialBy&lt;T, K&gt;</code> that makes only the given keys optional and keeps the rest required.",
          example: `interface Product { id: number; name: string; price: number; }

const draft: PartialBy<Product, 'id'> = { name: 'Pen', price: 10 };
const bad: PartialBy<Product, 'id'> = { name: 'Pen' }; // Error: price is missing`,
          solution: `type PartialBy<T, K extends keyof T> =
  Omit<T, K> & Partial<Pick<T, K>>;`,
          points: [
            "Remove the keys, then add them back as optional.",
            "<code>&amp;</code> joins both types into one.",
          ],
        },
      ],
    },
    {
      title: "Narrowing and Data Modelling",
      description: "Design types so wrong states cannot be written.",
      items: [
        {
          title: "Shape Area",
          summary: "Discriminated union with a never check.",
          definition: "Write <code>area(shape)</code> for a circle, square and rectangle. The compiler should warn you if a new shape is added but not handled.",
          example: `area({ kind: 'square', side: 4 });                // 16
area({ kind: 'rectangle', width: 2, height: 5 }); // 10
area({ kind: 'square', radius: 4 });              // Error: a square needs side`,
          solution: `type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'square'; side: number }
  | { kind: 'rectangle'; width: number; height: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case 'circle':
      return Math.PI * shape.radius ** 2;
    case 'square':
      return shape.side ** 2;
    case 'rectangle':
      return shape.width * shape.height;
    default: {
      const missing: never = shape;
      throw new Error('Unknown shape: ' + JSON.stringify(missing));
    }
  }
}`,
          points: [
            "The common field <code>kind</code> tells TypeScript which shape it is inside each <code>case</code>.",
            "In <code>default</code> nothing is left, so <code>shape</code> is <code>never</code>. A new unhandled shape gives a compile error there.",
          ],
        },
        {
          title: "Custom Type Guard",
          summary: "Check unknown data safely.",
          definition: "Data from an API is <code>unknown</code>. Write <code>isUser</code> that checks it and tells TypeScript the type.",
          example: `isUser({ id: 1, name: 'Amit' }); // true
isUser({ id: '1' });             // false
isUser(null);                    // false`,
          solution: `interface User {
  id: number;
  name: string;
}

function isUser(value: unknown): value is User {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof value.id === 'number' &&
    'name' in value &&
    typeof value.name === 'string'
  );
}

function greet(data: unknown): string {
  return isUser(data) ? 'Hi ' + data.name : 'Invalid user';
}`,
          points: [
            "<code>value is User</code> is a type predicate. When it returns true, the variable is treated as <code>User</code>.",
            "Check for <code>null</code>, because <code>typeof null</code> is also <code>'object'</code>.",
            "Better than <code>data as User</code>, which checks nothing.",
          ],
        },
        {
          title: "Remove null from an Array",
          summary: "Filter and get a clean type.",
          definition: "Write <code>compact</code> that removes <code>null</code> and <code>undefined</code>. The result type should be <code>T[]</code>.",
          example: `compact([1, null, 2, undefined, 0]); // [1, 2, 0]`,
          solution: `function compact<T>(items: (T | null | undefined)[]): T[] {
  return items.filter(
    (item): item is T => item !== null && item !== undefined
  );
}`,
          points: [
            "The predicate <code>item is T</code> tells <code>filter</code> what type is left.",
            "Do not use <code>filter(Boolean)</code> here: it also removes <code>0</code> and empty strings.",
          ],
        },
        {
          title: "API Request State",
          summary: "Loading, success or error, never mixed.",
          definition: "Model an API request so <code>data</code> exists only on success and <code>message</code> only on error. Then write a function that shows the state as text.",
          example: `show({ status: 'loading' });                 // 'Loading...'
show({ status: 'success', data: ['a', 'b'] }); // '2 items'
show({ status: 'error', message: 'Timeout' }); // 'Error: Timeout'
show({ status: 'success' });                 // Error: data is missing`,
          solution: `type RequestState<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string };

function show(state: RequestState<string[]>): string {
  switch (state.status) {
    case 'loading':
      return 'Loading...';
    case 'success':
      return state.data.length + ' items';
    case 'error':
      return 'Error: ' + state.message;
  }
}`,
          points: [
            "With <code>{ loading: boolean; data?: T; error?: string }</code>, loading and error could both be set. The union makes that impossible.",
            "<b>Use:</b> a signal in Angular: <code>signal&lt;RequestState&lt;User[]&gt;&gt;({ status: 'loading' })</code>.",
          ],
        },
        {
          title: "Union Type from an Object",
          summary: "as const instead of an enum.",
          definition: "You have an object of roles. Create a <code>Role</code> type from its values without typing them again.",
          example: `const r: Role = 'admin';
const wrong: Role = 'guest'; // Error: 'guest' is not a Role`,
          solution: `const ROLES = {
  Admin: 'admin',
  Editor: 'editor',
  Viewer: 'viewer',
} as const;

type Role = (typeof ROLES)[keyof typeof ROLES];
// 'admin' | 'editor' | 'viewer'`,
          points: [
            "<code>as const</code> keeps the exact values. Without it, <code>Role</code> would be just <code>string</code>.",
            "<code>typeof ROLES</code> gets the object's type, and <code>[keyof ...]</code> reads all its values.",
            "The list lives in one place, so the type can never go out of date.",
          ],
        },
      ],
    },
    {
      title: "Typed Classes",
      description: "Small classes with generics and access modifiers.",
      items: [
        {
          title: "Generic Stack",
          summary: "Last in, first out.",
          definition: "Create a <code>Stack&lt;T&gt;</code> class with <code>push</code>, <code>pop</code>, <code>peek</code> and <code>size</code>.",
          example: `const stack = new Stack<number>();
stack.push(1);
stack.push(2);

stack.pop();     // 2
stack.peek();    // 1
stack.size;      // 1
stack.push('x'); // Error: only numbers allowed`,
          solution: `class Stack<T> {
  private items: T[] = [];

  push(item: T): void {
    this.items.push(item);
  }

  pop(): T | undefined {
    return this.items.pop();
  }

  peek(): T | undefined {
    return this.items[this.items.length - 1];
  }

  get size(): number {
    return this.items.length;
  }
}`,
          points: [
            "<code>private</code> stops outside code from changing the array directly.",
            "<code>pop</code> and <code>peek</code> can return <code>undefined</code> when the stack is empty.",
            "<b>Follow-up:</b> for a Queue, use <code>shift()</code> to remove from the front.",
          ],
        },
        {
          title: "Generic Repository",
          summary: "One CRUD class for every model.",
          definition: "Create a <code>Repository</code> class that works for any model that has an <code>id</code>. Add <code>add</code>, <code>getById</code>, <code>update</code> and <code>remove</code>.",
          example: `interface User { id: number; name: string; }
const users = new Repository<User>();
users.add({ id: 1, name: 'Amit' });

users.update(1, { name: 'Amit K' }); // { id: 1, name: 'Amit K' }
users.remove(1);                     // true
users.getById(1);                    // undefined
users.update(1, { id: 5 });          // Error: id cannot be changed`,
          solution: `class Repository<T extends { id: number }> {
  private items = new Map<number, T>();

  add(item: T): void {
    this.items.set(item.id, item);
  }

  getById(id: number): T | undefined {
    return this.items.get(id);
  }

  update(id: number, changes: Partial<Omit<T, 'id'>>): T | undefined {
    const current = this.items.get(id);
    if (!current) return undefined;
    const updated = { ...current, ...changes };
    this.items.set(id, updated);
    return updated;
  }

  remove(id: number): boolean {
    return this.items.delete(id);
  }
}`,
          points: [
            "<code>T extends { id: number }</code> makes sure <code>item.id</code> exists.",
            "<code>Partial&lt;Omit&lt;T, 'id'&gt;&gt;</code> means \"send any fields except id\".",
          ],
        },
        {
          title: "Typed Event Emitter",
          summary: "Event name decides the data type.",
          definition: "Create an <code>Emitter</code> with <code>on</code> and <code>emit</code>. Each event name must accept only its own data type.",
          example: `interface AppEvents {
  login: { name: string };
  logout: undefined;
}
const events = new Emitter<AppEvents>();
events.on('login', (user) => console.log('Hi ' + user.name));

events.emit('login', { name: 'Neha' }); // logs 'Hi Neha'
events.emit('login', 'Neha');           // Error: needs an object with name`,
          solution: `class Emitter<Events extends object> {
  private handlers: {
    [K in keyof Events]?: ((data: Events[K]) => void)[];
  } = {};

  on<K extends keyof Events>(name: K, handler: (data: Events[K]) => void): void {
    const list = this.handlers[name] ?? [];
    this.handlers[name] = [...list, handler];
  }

  emit<K extends keyof Events>(name: K, data: Events[K]): void {
    this.handlers[name]?.forEach((handler) => handler(data));
  }
}`,
          points: [
            "One interface maps each event name to its data.",
            "<code>K</code> links the name and the data, so <code>'login'</code> always needs <code>{ name }</code>.",
            "<b>Follow-up:</b> return a function from <code>on</code> that removes the handler, to avoid memory leaks.",
          ],
        },
        {
          title: "Singleton Class",
          summary: "Only one object is ever created.",
          definition: "Create a <code>Logger</code> class that can have only one instance.",
          example: `Logger.getInstance() === Logger.getInstance(); // true
new Logger(); // Error: constructor is private`,
          solution: `class Logger {
  private static instance?: Logger;

  private constructor() {}

  static getInstance(): Logger {
    return (Logger.instance ??= new Logger());
  }

  log(message: string): void {
    console.log(message);
  }
}`,
          points: [
            "A <code>private constructor</code> blocks <code>new Logger()</code> from outside.",
            "<code>??=</code> creates the object only the first time.",
            "In Angular, <code>providedIn: 'root'</code> already gives you a single service instance.",
          ],
        },
      ],
    },
    {
      title: "Fix the Error",
      description: "This code does not compile in strict mode. Say why, then fix it.",
      items: [
        {
          title: "Object is possibly undefined",
          summary: "find() may return nothing.",
          definition: "Why does this fail, and how do you fix it?",
          example: `const users = [{ id: 1, name: 'Amit' }];

const user = users.find((u) => u.id === 2);
console.log(user.name);`,
          solution: `const users = [{ id: 1, name: 'Amit' }];

const user = users.find((u) => u.id === 2);
console.log(user?.name ?? 'Not found');`,
          points: [
            "<code>find</code> returns <code>undefined</code> when nothing matches.",
            "Use <code>?.</code> with <code>??</code>, or an <code>if (user)</code> check.",
            "Avoid <code>user!.name</code>: it hides the error and crashes at runtime.",
          ],
        },
        {
          title: "error is of type unknown",
          summary: "Reading message in a catch block.",
          definition: "Why does <code>error.message</code> fail, and how do you fix it?",
          example: `try {
  JSON.parse('{bad json');
} catch (error) {
  console.log(error.message);
}`,
          solution: `try {
  JSON.parse('{bad json');
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.log(message);
}`,
          points: [
            "Code can throw anything, even a string, so in strict mode the caught value is <code>unknown</code>.",
            "Check with <code>instanceof Error</code> before reading <code>message</code>.",
          ],
        },
        {
          title: "string is not assignable to a union",
          summary: "Literal type becomes string.",
          definition: "The value is <code>'GET'</code>, so why does the call fail?",
          example: `function send(url: string, method: 'GET' | 'POST') {
  console.log(method, url);
}

const req = { url: '/users', method: 'GET' };
send(req.url, req.method);`,
          solution: `function send(url: string, method: 'GET' | 'POST') {
  console.log(method, url);
}

const req = { url: '/users', method: 'GET' } as const;
send(req.url, req.method);`,
          points: [
            "Object properties can change later, so TypeScript stores <code>method</code> as <code>string</code>.",
            "<code>as const</code> keeps the exact value <code>'GET'</code> and makes the object readonly.",
            "You can also give the object a type: <code>const req: { url: string; method: 'GET' | 'POST' } = ...</code>.",
          ],
        },
        {
          title: "Object.keys index error",
          summary: "Keys are string[], not your keys.",
          definition: "Why does <code>prices[key]</code> fail, and how do you fix it?",
          example: `const prices = { pen: 10, book: 50 };

let total = 0;
for (const key of Object.keys(prices)) {
  total += prices[key];
}
console.log(total);`,
          solution: `const prices = { pen: 10, book: 50 };

let total = 0;
for (const price of Object.values(prices)) {
  total += price;
}
console.log(total);`,
          points: [
            "<code>Object.keys</code> returns <code>string[]</code>, and any string is not a safe key for <code>prices</code>.",
            "If you need only values, use <code>Object.values</code>. For both, use <code>Object.entries</code>.",
            "If you must use the key: <code>prices[key as keyof typeof prices]</code>.",
          ],
        },
        {
          title: "Unknown property in object",
          summary: "Excess property check.",
          definition: "Why does this fail, and what are the ways to fix it?",
          example: `interface User { name: string; }

const user: User = { name: 'Amit', age: 28 };
console.log(user);`,
          solution: `interface User { name: string; age?: number; }

const user: User = { name: 'Amit', age: 28 };
console.log(user);`,
          points: [
            "When you write an object directly, TypeScript rejects extra fields. This catches spelling mistakes.",
            "Add the field to the interface if it is valid, or remove it from the object.",
            "<b>Tricky follow-up:</b> if the object is stored in another variable first, the extra field is allowed.",
          ],
        },
      ],
    },
  ],
});
