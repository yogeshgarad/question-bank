// JavaScript tab.
// Each group: { title, description, items: [{ title, summary, definition, example? }] }
(window.QB_SECTIONS = window.QB_SECTIONS || []).push({
  id: "javascript",
  label: "JavaScript",
  description: "Core JavaScript concepts with definitions and practice examples.",
  groups: [
    {
      title: "Top ES6 Features",
      description: "Here are the important features you should understand for interviews.",
      items: [
        {
          title: "let and const",
          summary: "Block scoped variable declarations.",
          definition:
            "<code>let</code> and <code>const</code> are block scoped: they exist only inside the nearest <code>{ }</code>. <code>let</code> can be reassigned; <code>const</code> cannot be reassigned, though an object or array it holds can still be changed. Unlike <code>var</code>, they are not usable before their declaration (temporal dead zone).",
          example: `if (true) {
  var a = 1;
  let b = 2;
  const c = 3;
}
console.log(a); // 1
console.log(b); // ReferenceError: b is not defined

const user = { name: 'Yogesh' };
user.name = 'Raj'; // allowed: object is mutated
user = {};         // TypeError: Assignment to constant variable`,
        },
        {
          title: "Arrow Functions",
          summary: "Shorter function syntax and lexical this.",
          definition:
            "A shorter way to write functions. Arrow functions do not have their own <code>this</code>, <code>arguments</code> or <code>prototype</code>; <code>this</code> comes from the surrounding scope. They cannot be used as constructors.",
          example: `const add = (a, b) => a + b;
const square = n => n * n;
const makeUser = name => ({ name }); // return an object

const timer = {
  seconds: 0,
  start() {
    setInterval(() => {
      this.seconds++; // 'this' is timer, from start()
    }, 1000);
  },
};`,
        },
        {
          title: "Template Literals",
          summary: "String interpolation using backticks.",
          definition:
            "Strings written with backticks. They support <code>${expression}</code> interpolation and multi-line text without <code>\\n</code>.",
          example: `const name = 'Yogesh';
const items = 3;

const msg = \`Hello \${name}, you have \${items * 2} new messages.\`;

const html = \`
  <ul>
    <li>\${name}</li>
  </ul>
\`;`,
        },
        {
          title: "Destructuring",
          summary: "Extract values from arrays and objects.",
          definition:
            "Unpacks values from arrays (by position) or properties from objects (by name) into variables. Supports renaming, default values and nesting.",
          example: `const [first, second, ...others] = [10, 20, 30, 40];
// first = 10, second = 20, others = [30, 40]

const user = { id: 1, name: 'Yogesh', city: 'Pune' };
const { name, city: location, role = 'dev' } = user;
// name = 'Yogesh', location = 'Pune', role = 'dev'

// In function parameters
function greet({ name }) {
  return \`Hi \${name}\`;
}

// Swap variables
let x = 1, y = 2;
[x, y] = [y, x];`,
        },
        {
          title: "Spread Operator (...)",
          summary: "Expand array or object elements.",
          definition:
            "<code>...</code> expands an iterable or object into individual elements. Used to copy, merge and pass arrays as arguments. Copies are shallow.",
          example: `const a = [1, 2];
const b = [...a, 3, 4];       // [1, 2, 3, 4]

const base = { theme: 'light', lang: 'en' };
const settings = { ...base, theme: 'dark' };
// { theme: 'dark', lang: 'en' }

Math.max(...[5, 9, 2]);        // 9`,
        },
        {
          title: "Rest Parameters (...)",
          summary: "Collect multiple arguments into an array.",
          definition:
            "The same <code>...</code> syntax, but used in a function's parameter list (or destructuring) to gather the remaining values into a real array. It must be the last parameter.",
          example: `function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}
sum(1, 2, 3); // 6

function log(level, ...messages) {
  console.log(\`[\${level}]\`, messages.join(' '));
}
log('INFO', 'App', 'started');`,
        },
        {
          title: "Default Parameters",
          summary: "Provide default values to function parameters.",
          definition:
            "A parameter gets its default value when the argument is missing or <code>undefined</code> (not when it is <code>null</code>). Defaults can use earlier parameters.",
          example: `function greet(name = 'Guest', greeting = \`Hello \${name}\`) {
  return greeting;
}
greet();            // 'Hello Guest'
greet('Yogesh');    // 'Hello Yogesh'
greet(undefined);   // 'Hello Guest'
greet(null);        // 'Hello null'`,
        },
        {
          title: "Enhanced Object Literals",
          summary: "Shorter object property and method syntax.",
          definition:
            "Shorthand when building objects: property names from variables, method shorthand without <code>function</code>, and computed property names in <code>[ ]</code>.",
          example: `const name = 'Yogesh';
const key = 'role';

const user = {
  name,                 // same as name: name
  [key]: 'developer',   // computed key -> role: 'developer'
  greet() {             // method shorthand
    return \`Hi, I am \${this.name}\`;
  },
};`,
        },
        {
          title: "Classes",
          summary: "Class based object oriented programming.",
          definition:
            "Cleaner syntax over JavaScript's prototype inheritance. Supports <code>constructor</code>, methods, <code>extends</code>, <code>super</code>, <code>static</code> members, getters/setters and <code>#private</code> fields.",
          example: `class Animal {
  #sound;                       // private field
  constructor(name, sound) {
    this.name = name;
    this.#sound = sound;
  }
  speak() {
    return \`\${this.name} says \${this.#sound}\`;
  }
  static create(name) {
    return new Animal(name, '...');
  }
}

class Dog extends Animal {
  constructor(name) {
    super(name, 'Woof');
  }
}

new Dog('Tommy').speak(); // 'Tommy says Woof'`,
        },
        {
          title: "Modules (import/export)",
          summary: "Organize code into reusable modules.",
          definition:
            "Each file is a module with its own scope. Use <code>export</code> to share values (named or one default) and <code>import</code> to use them. <code>import()</code> loads a module lazily and returns a Promise.",
          example: `// math.js
export const PI = 3.14;
export function add(a, b) { return a + b; }
export default function multiply(a, b) { return a * b; }

// app.js
import multiply, { add, PI as pi } from './math.js';
import * as math from './math.js';

// Lazy loading
const { add: lazyAdd } = await import('./math.js');`,
        },
        {
          title: "Promises",
          summary: "Handle asynchronous operations.",
          definition:
            "An object for a value that will be available later. States: <code>pending</code>, <code>fulfilled</code> or <code>rejected</code>. Chain with <code>.then()</code>, <code>.catch()</code>, <code>.finally()</code>, or use <code>async/await</code>. Helpers: <code>Promise.all</code>, <code>allSettled</code>, <code>race</code>, <code>any</code>.",
          example: `const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

function getUser(id) {
  return new Promise((resolve, reject) => {
    if (id > 0) resolve({ id, name: 'Yogesh' });
    else reject(new Error('Invalid id'));
  });
}

getUser(1)
  .then(user => console.log(user.name))
  .catch(err => console.error(err.message))
  .finally(() => console.log('done'));

// Same with async/await
async function load() {
  try {
    await wait(500);
    const user = await getUser(1);
    console.log(user);
  } catch (err) {
    console.error(err);
  }
}`,
        },
        {
          title: "Map and Set",
          summary: "Work with unique values and key value collections.",
          definition:
            "<code>Map</code> stores key-value pairs where keys can be any type and insertion order is kept. <code>Set</code> stores unique values only. Both have <code>size</code> and are iterable.",
          example: `const map = new Map();
map.set('name', 'Yogesh');
map.set(42, 'answer');
map.get('name');   // 'Yogesh'
map.has(42);       // true
map.size;          // 2

const set = new Set([1, 2, 2, 3]);
set.add(4);
set.has(2);        // true

// Remove duplicates from an array
const unique = [...new Set([1, 1, 2, 3, 3])]; // [1, 2, 3]`,
        },
        {
          title: "for...of Loop",
          summary: "Iterate over iterable values.",
          definition:
            "Loops over the <em>values</em> of an iterable: arrays, strings, Maps, Sets and more. <code>for...in</code> instead loops over an object's <em>keys</em>.",
          example: `for (const n of [10, 20, 30]) console.log(n);   // 10 20 30
for (const ch of 'abc') console.log(ch);         // a b c

const map = new Map([['a', 1], ['b', 2]]);
for (const [key, value] of map) console.log(key, value);

for (const [i, v] of ['x', 'y'].entries()) console.log(i, v);

// for...in gives keys
for (const i in [10, 20]) console.log(i);       // '0' '1'`,
        },
        {
          title: "Symbols",
          summary: "Create unique primitive identifiers.",
          definition:
            "A primitive type whose every value is unique, even with the same description. Used for hidden or collision-free object keys, and for built-in hooks like <code>Symbol.iterator</code>. Symbol keys are skipped by <code>for...in</code> and <code>JSON.stringify</code>.",
          example: `const id1 = Symbol('id');
const id2 = Symbol('id');
id1 === id2; // false

const user = { name: 'Yogesh', [id1]: 101 };
user[id1];           // 101
Object.keys(user);   // ['name']  (symbol key hidden)

// Make an object iterable
const range = {
  *[Symbol.iterator]() { yield 1; yield 2; yield 3; },
};
[...range]; // [1, 2, 3]`,
        },
      ],
    },
    {
      title: "JavaScript Fundamentals",
      description: "How JavaScript runs, its types, operators and built-in methods.",
      items: [
        {
          title: "What is JavaScript?",
          summary: "The programming language of the web.",
          definition:
            "JavaScript is a high-level, dynamically typed programming language used to make web applications interactive and dynamic.",
          points: [
            "<b>HTML</b> is the structure, <b>CSS</b> is the style, <b>JavaScript</b> is the behavior.",
            "<b>Dynamically typed:</b> a variable can hold any type, and types are checked while the code runs.",
            "<b>Single-threaded:</b> it runs one piece of code at a time.",
            "Runs in browsers, and on servers with Node.js.",
          ],
          example: `let value = 10;
console.log(typeof value); // number

value = 'ten';             // allowed: the type can change
console.log(typeof value); // string`,
        },
        {
          title: "How JavaScript Code Runs",
          summary: "Execution context and call stack.",
          definition:
            "JavaScript executes code using an <b>Execution Context</b>. Whenever JavaScript runs, it creates an environment to manage variables and functions.",
          points: [
            "There is one global context, and each function call creates a new one.",
            "<b>1. Creation phase:</b> memory is set up. <code>var</code> gets <code>undefined</code>, function declarations are fully ready, <code>let</code> and <code>const</code> cannot be used yet.",
            "<b>2. Execution phase:</b> the code runs line by line and values are assigned.",
            "<b>Call stack:</b> each call goes on top and is removed when it finishes (last in, first out).",
            "Endless recursion fills the stack: <code>Maximum call stack size exceeded</code>.",
          ],
          example: `console.log(a); // undefined
var a = 10;

function first() {
  second();
  console.log('first done'); // first done
}
function second() {
  console.log('second done'); // second done
}

first();
// Stack: global -> first -> second
// Prints 'second done', then 'first done'`,
        },
        {
          title: "JavaScript Engine (V8)",
          summary: "Parser, interpreter and compiler.",
          definition:
            "A JavaScript engine is responsible for executing JavaScript code.",
          points: [
            "V8 uses both an interpreter and a compiler. This is called <b>JIT (Just-In-Time) compilation</b>.",
            "<b>Interpreter:</b> starts running quickly.",
            "<b>Compiler:</b> turns code that runs often into fast machine code.",
            "If the types change later, V8 drops the optimized code and goes back to bytecode (<b>deoptimization</b>).",
            "<b>Engines:</b> V8 (Chrome, Edge, Node.js), SpiderMonkey (Firefox), JavaScriptCore (Safari).",
          ],
          diagram: `
<div class="dg">
  <div class="dg-steps">
    <div class="dg-step"><b>Source code</b><small>your .js file</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step"><b>Parser</b><small>builds a syntax tree (AST)</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step"><b>Ignition</b><small>interpreter: makes and runs bytecode</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step"><b>TurboFan</b><small>compiler: optimizes code that runs often</small></div>
  </div>
  <p class="dg-cap">Simplified V8 flow.</p>
</div>`,
          example: `function add(a, b) { return a + b; }

for (let i = 0; i < 100000; i++) add(i, 1); // runs often: can be optimized
console.log(add('a', 'b')); // ab
// New types (strings) can cause deoptimization`,
        },
        {
          title: "Data Types",
          summary: "7 primitives and objects.",
          definition:
            "Data types define what kind of value a variable can store. JavaScript has 8 main data types: 7 primitive types and object.",
          points: [
            "Arrays, functions and dates are objects.",
            "<b>Primitives:</b> string, number, boolean, undefined, null, bigint, symbol. They are copied by value and cannot be changed.",
            "<b>Objects</b> are shared by reference: two variables can point to the same object.",
            "<b>undefined:</b> no value given yet. <b>null:</b> empty on purpose.",
            "<code>typeof null</code> is <code>'object'</code>, an old JavaScript bug. Use <code>Array.isArray()</code> to check for arrays.",
          ],
          example: `console.log(typeof 'Yogesh');  // string
console.log(typeof 123n);      // bigint
console.log(typeof undefined); // undefined
console.log(typeof null);      // object
console.log(typeof []);        // object

let a = 5;
let b = a;       // copy of the value
b = 9;
console.log(a);  // 5

const x = { city: 'Pune' };
const y = x;     // same object
y.city = 'Mumbai';
console.log(x.city); // Mumbai`,
        },
        {
          title: "Operators, Comma and ??",
          summary: "Including nullish coalescing.",
          definition:
            "Operators perform operations on variables and values.",
          points: [
            "<b>Common kinds:</b> arithmetic, comparison, logical, assignment and ternary.",
            "<b>??</b> uses the right side only when the left is <code>null</code> or <code>undefined</code>.",
            "<b>||</b> uses the right side for any falsy value, including <code>0</code>, <code>''</code> and <code>false</code>.",
            "<b>&amp;&amp;</b> returns the first falsy value, or the last value.",
            "<b>Comma</b> runs each expression and returns the last one. Rarely used.",
          ],
          example: `const count = 0;
console.log(count || 10); // 10
console.log(count ?? 10); // 0
console.log(null ?? 'Guest'); // Guest

console.log((1 + 2, 3 + 4)); // 7

const age = 20;
console.log(age >= 18 ? 'Adult' : 'Minor'); // Adult`,
        },
        {
          title: "Array Methods",
          summary: "Add, remove, copy and search.",
          definition:
            "Array methods help us add, remove, search, modify, and iterate over array elements.",
          points: [
            "<b>Change the original:</b> <code>push</code>, <code>pop</code>, <code>shift</code>, <code>unshift</code>, <code>splice</code>, <code>sort</code>, <code>reverse</code>.",
            "<b>Do not change it:</b> <code>slice</code>, <code>concat</code>, <code>join</code>, <code>includes</code>, <code>indexOf</code>, <code>map</code>, <code>filter</code>.",
            "<b>slice(start, end)</b> copies a part. <b>splice(start, count)</b> removes or adds items in place.",
            "<code>sort()</code> compares as text by default, so pass a compare function for numbers.",
          ],
          example: `const nums = [10, 20, 30, 40];

console.log(nums.slice(1, 3)); // [20, 30]
console.log(nums.length);      // 4

console.log(nums.splice(1, 2)); // [20, 30]
console.log(nums);              // [10, 40]

nums.push(50);    // add at the end
nums.unshift(5);  // add at the start
console.log(nums);              // [5, 10, 40, 50]
console.log(nums.includes(40)); // true

console.log([10, 9, 1].sort());                // [1, 10, 9]
console.log([10, 9, 1].sort((a, b) => a - b)); // [1, 9, 10]`,
        },
        {
          title: "map, filter and reduce",
          summary: "Transform, select and combine.",
          definition:
            "These are higher-order array methods. <b>map</b> transforms each element, <b>filter</b> keeps the elements that satisfy a condition, and <b>reduce</b> reduces an array into a single value.",
          points: [
            "None of them changes the original array.",
            "<b>map:</b> changes every item; returns a new array of the same length.",
            "<b>filter:</b> keeps the items that pass a condition.",
            "<b>reduce:</b> combines all items into one result: a total, an object and so on.",
            "Give <code>reduce</code> a start value. Without one, an empty array throws an error.",
          ],
          example: `const cart = [
  { name: 'Pen', price: 10 },
  { name: 'Book', price: 200 },
  { name: 'Bag', price: 900 },
];

console.log(cart.map((i) => i.name)); // ['Pen', 'Book', 'Bag']
console.log(cart.filter((i) => i.price > 100).length); // 2
console.log(cart.reduce((sum, i) => sum + i.price, 0)); // 1110`,
        },
        {
          title: "find and findIndex",
          summary: "First match, or its position.",
          definition:
            "Both methods search an array based on a condition. <code>find()</code> returns the first matching element; <code>findIndex()</code> returns its index.",
          points: [
            "Both stop at the first match.",
            "<b>No match:</b> <code>find</code> gives <code>undefined</code>, <code>findIndex</code> gives <code>-1</code>.",
            "<code>filter</code> returns all matches; <code>find</code> returns only the first.",
            "<code>indexOf</code> looks for a value; <code>findIndex</code> uses a condition, so it suits objects.",
          ],
          example: `const users = [
  { id: 1, name: 'Raj' },
  { id: 2, name: 'Amit' },
];

console.log(users.find((u) => u.id === 2).name); // Amit
console.log(users.findIndex((u) => u.id === 2)); // 1
console.log(users.find((u) => u.id === 9));      // undefined
console.log(users.findIndex((u) => u.id === 9)); // -1`,
        },
        {
          title: "String Methods",
          summary: "Search, cut, replace and split.",
          definition:
            "String methods help manipulate and work with text.",
          points: [
            "Strings are <b>immutable</b>: each method returns a new value and the original stays the same.",
            "<b>Search:</b> <code>includes</code>, <code>indexOf</code>, <code>startsWith</code>, <code>endsWith</code>.",
            "<b>Cut and change:</b> <code>slice</code>, <code>trim</code>, <code>toUpperCase</code>, <code>padStart</code>.",
            "<code>replace</code> with text changes only the first match; <code>replaceAll</code> changes all.",
            "<code>split</code> makes an array; the array method <code>join</code> makes a string again.",
          ],
          example: `const text = 'Hello JavaScript';

console.log(text.length);           // 16
console.log(text.includes('Java')); // true
console.log(text.slice(0, 5));      // Hello
console.log(text.toUpperCase());    // HELLO JAVASCRIPT
console.log(text);                  // Hello JavaScript

console.log('a-b-c'.replace('-', '+'));    // a+b-c
console.log('a-b-c'.replaceAll('-', '+')); // a+b+c
console.log('a-b-c'.split('-'));           // ['a', 'b', 'c']
console.log('7'.padStart(2, '0'));         // 07`,
        },
      ],
    },
    {
      title: "Functions, Scope and this",
      description: "Common interview topics about how functions behave.",
      items: [
        {
          title: "Functions",
          summary: "Declaration vs expression.",
          definition:
            "A function is a reusable block of code designed to perform a particular task.",
          points: [
            "Without a <code>return</code>, the result is <code>undefined</code>.",
            "<b>Declaration:</b> fully hoisted, so it can be called before its line.",
            "<b>Expression:</b> stored in a variable, so it cannot be called before that line.",
            "Other kinds: arrow, anonymous (no name) and IIFE.",
            "Functions are values: store them, pass them or return them.",
          ],
          example: `console.log(add(2, 3)); // 5
function add(a, b) {    // declaration
  return a + b;
}

const multiply = function (a, b) { // expression
  return a * b;
};
console.log(multiply(2, 3)); // 6

function noReturn() {}
console.log(noReturn()); // undefined`,
        },
        {
          title: "Lexical Scope",
          summary: "Scope depends on where code is written.",
          definition:
            "Lexical scope means a function can access variables from the scope where it was defined.",
          points: [
            "It depends on where the function is written, not where it is called.",
            "Inner functions can read outer variables; outer code cannot read inner ones.",
            "<b>Scope chain:</b> JavaScript looks in the current scope, then the outer one, up to global.",
            "Scopes: global, module, function and block (<code>{ }</code> with <code>let</code> or <code>const</code>).",
            "Closures work because of lexical scope.",
          ],
          example: `const name = 'global';

function show() {
  console.log(name); // global
}

function run() {
  const name = 'local';
  show(); // still uses the scope where show() was written
}
run();`,
        },
        {
          title: "Closure",
          summary: "A function that remembers its outer variables.",
          definition:
            "A closure is created when an inner function remembers and accesses variables from its outer function even after the outer function has finished executing.",
          points: [
            "<b>Step 1:</b> <code>counter()</code> runs once, creates <code>count = 0</code>, and returns the inner function.",
            "<b>Step 2:</b> <code>increment</code> now holds that inner function.",
            "<b>Step 3:</b> <code>counter()</code> has finished, but the inner function still remembers <code>count</code>.",
            "<b>Step 4:</b> each <code>increment()</code> call adds 1 to the same <code>count</code>, so it doesn't go back to 0.",
            "<b>Used for:</b> private data, debounce, memoize, currying and event handlers.",
            "It remembers the <b>variable</b>, not a copy of its value.",
            "<b>Watch out:</b> a closure that is kept alive also keeps its variables in memory.",
          ],
          example: `function counter() {
  let count = 0;

  return function () {
    count++;
    console.log(count);
  };
}

const increment = counter();

increment(); // 1
increment(); // 2
increment(); // 3`,
        },
        {
          title: "this Keyword",
          summary: "Decided by how a function is called.",
          definition:
            "<code>this</code> refers to the object a function is working with. Its value depends on how the function is called.",
          points: [
            "<code>obj.method()</code>: <code>this</code> is <code>obj</code>, the object before the dot.",
            "<code>fn()</code>: <code>undefined</code> in strict mode and modules, otherwise the global object.",
            "<code>new Fn()</code>: the new object. <code>call</code>, <code>apply</code>, <code>bind</code>: the object you pass.",
            "<b>Arrow function:</b> has no own <code>this</code>; it uses the one from the surrounding code.",
            "In a normal DOM event listener, <code>this</code> is the element the listener is on.",
          ],
          example: `const user = {
  name: 'Yogesh',
  greet() { return this?.name; },
};

console.log(user.greet()); // Yogesh

const greet = user.greet;  // the object is lost
// greet();                // 'this' is not user anymore

const fixed = user.greet.bind(user);
console.log(fixed());      // Yogesh`,
        },
        {
          title: "call, apply and bind",
          summary: "Set this yourself.",
          definition:
            "These methods allow us to control the <code>this</code> value when calling a function.",
          points: [
            "<b>call:</b> runs now, arguments one by one.",
            "<b>apply:</b> runs now, arguments in an array.",
            "<b>bind:</b> does not run; returns a new function to call later.",
            "They cannot change <code>this</code> of an arrow function.",
          ],
          example: `function greet(city, country) {
  return this.name + ', ' + city + ', ' + country;
}
const user = { name: 'Yogesh' };

console.log(greet.call(user, 'Pune', 'India'));    // Yogesh, Pune, India
console.log(greet.apply(user, ['Pune', 'India'])); // Yogesh, Pune, India

const later = greet.bind(user, 'Pune');
console.log(later('India'));                       // Yogesh, Pune, India`,
        },
        {
          title: "Callback",
          summary: "A function passed to another function.",
          definition:
            "A callback is a function passed as an argument to another function and called later.",
          points: [
            "<b>Synchronous:</b> <code>map</code>, <code>filter</code>, <code>forEach</code>.",
            "<b>Asynchronous:</b> <code>setTimeout</code>, event listeners.",
            "<b>Callback hell:</b> many nested callbacks are hard to read. Promises and async/await solve this.",
          ],
          example: `// 1. Synchronous callback: runs immediately
function placeOrder(item, onDone) {
  console.log('Order: ' + item); // Order: Book
  onDone('Thank you');
}

placeOrder('Book', (message) => {
  console.log(message); // Thank you
});

// 2. Asynchronous callback: runs after 2 seconds
function saveEmployee(name, callback) {
  console.log('Saving employee...');

  let dataSaved = true; // simulating database save

  if (dataSaved) {
    setTimeout(() => {
      callback('Employee saved successfully: ' + name);
    }, 2000);
  }
}

function onSuccess(message) {
  console.log(message);
}

saveEmployee('Yogesh', onSuccess);
// Saving employee...
// Employee saved successfully: Yogesh  (after 2 seconds)`,
        },
        {
          title: "Higher-Order Functions and IIFE",
          summary: "Functions as values, and run-at-once functions.",
          definition:
            "A <b>higher-order function</b> is a function that accepts another function as an argument or returns another function. An <b>IIFE</b> is a function that executes immediately after it is defined.",
          points: [
            "IIFE = Immediately Invoked Function Expression.",
            "<b>HOF examples:</b> <code>map</code>, <code>filter</code>, <code>reduce</code>, <code>debounce</code>.",
            "<b>IIFE use:</b> keep variables out of the global scope. Common before ES modules.",
            "An async IIFE lets you use <code>await</code> where top-level <code>await</code> is not available.",
          ],
          example: `// Higher-order function: returns a function
const multiplyBy = (n) => (x) => x * n;
const double = multiplyBy(2);
console.log(double(5)); // 10

// IIFE
const total = (function () {
  const price = 100; // not visible outside
  return price + 18;
})();
console.log(total); // 118`,
        },
        {
          title: "Infinite Currying",
          summary: "sum(1)(2)(3)...()",
          definition:
            "Currying converts a function with multiple arguments into a sequence of functions, each accepting one argument. <b>Infinite currying</b> allows repeated function calls until a stopping condition is reached.",
          points: [
            "Here the stopping condition is an empty call <code>()</code>, which returns the result.",
            "The running total is kept in a <b>closure</b>.",
            "Check <code>args.length</code>, not the value, so passing <code>0</code> or <code>undefined</code> does not end it by mistake.",
            "For normal currying, see Coding → JavaScript → \"Currying: sum(1)(2)(3)\".",
          ],
          example: `function sum(a) {
  return (...args) => (args.length === 0 ? a : sum(a + args[0]));
}

console.log(sum(1)(2)(3)());    // 6
console.log(sum(5)(0)(10)(1)()); // 16`,
        },
        {
          title: "Generator Functions",
          summary: "Pause and resume with yield.",
          definition:
            "A generator function can pause and resume execution using the <code>yield</code> keyword.",
          points: [
            "Written as <code>function*</code>. Calling it returns a generator object; the code starts on the first <code>next()</code>.",
            "<code>next()</code> returns <code>{ value, done }</code>.",
            "Works with <code>for...of</code> and spread.",
            "<b>Used for:</b> ids, long lists made one value at a time, and custom iterators.",
          ],
          example: `function* idGenerator() {
  let id = 1;
  while (true) yield id++; // pauses here each time
}

const ids = idGenerator();
console.log(ids.next().value); // 1
console.log(ids.next().value); // 2

function* steps() { yield 'a'; yield 'b'; }
console.log([...steps()]); // ['a', 'b']`,
        },
      ],
    },
    {
      title: "Objects and Prototypes",
      description: "Object methods, prototypes and weak collections.",
      items: [
        {
          title: "Objects in Detail",
          summary: "Create, change, copy and lock.",
          definition:
            "An object is a collection of key-value pairs used to store related data and functionality.",
          points: [
            "Keys are strings or symbols; values can be anything.",
            "<b>Read:</b> <code>user.name</code>, or <code>user[key]</code> when the key is in a variable.",
            "<b>List:</b> <code>Object.keys</code>, <code>Object.values</code>, <code>Object.entries</code>.",
            "<b>Object.freeze:</b> no adding, deleting or changing. <b>Object.seal:</b> no adding or deleting, but values can change.",
            "Freeze and <code>Object.assign</code> are <b>shallow</b>: nested objects are still shared and can change.",
          ],
          example: `const user = { name: 'Yogesh', city: 'Pune' };
user.role = 'Lead';  // add
delete user.city;    // delete

console.log(Object.keys(user));    // ['name', 'role']
console.log(Object.entries(user)); // [['name', 'Yogesh'], ['role', 'Lead']]
console.log('city' in user);       // false

const config = Object.freeze({ theme: 'dark', api: { retries: 1 } });
config.api.retries = 5;            // nested object is not frozen
console.log(config.api.retries);   // 5
console.log(Object.isFrozen(config)); // true`,
        },
        {
          title: "Prototype and Prototype Chain",
          summary: "How objects share methods.",
          definition:
            "Prototyping allows JavaScript objects to inherit properties and methods from other objects.",
          points: [
            "<b>Prototype chain:</b> if a property is not on the object, JavaScript looks in its prototype, then the next one, until <code>null</code>.",
            "Methods on the prototype are shared, not copied into every object.",
            "<code>class</code> and <code>extends</code> use prototypes underneath.",
            "<code>Fn.prototype</code> becomes the prototype of objects made with <code>new Fn()</code>.",
            "Use <code>Object.getPrototypeOf(obj)</code> instead of the old <code>__proto__</code>.",
          ],
          example: `const animal = {
  eat() { return this.name + ' is eating'; },
};
const dog = Object.create(animal); // prototype is animal
dog.name = 'Tommy';

console.log(dog.eat()); // Tommy is eating
console.log(Object.hasOwn(dog, 'eat'));  // false
console.log(Object.getPrototypeOf(dog) === animal); // true

class User { greet() {} }
console.log(new User().greet === User.prototype.greet); // true`,
        },
        {
          title: "WeakMap and WeakSet",
          summary: "Do not keep objects in memory.",
          definition:
            "<b>WeakSet</b> stores weakly held object references only. <b>WeakMap</b> stores weakly held object keys.",
          points: [
            "<b>Weakly held:</b> if nothing else uses the object, it can be removed from memory.",
            "<b>WeakMap</b> keys and <b>WeakSet</b> values must be objects (newer engines also allow some symbols), not strings or numbers.",
            "No loop and no <code>size</code>, because items can disappear at any time.",
            "<b>WeakMap use:</b> cache or private data for an object or DOM element.",
            "<b>WeakSet use:</b> mark objects as already seen.",
          ],
          example: `const cache = new WeakMap();
let user = { name: 'Yogesh' };

cache.set(user, 'extra data');
console.log(cache.get(user)); // extra data
console.log(cache.size);      // undefined

const seen = new WeakSet();
seen.add(user);
console.log(seen.has(user));  // true

user = null; // the object can now be cleaned from memory`,
        },
      ],
    },
    {
      title: "Async and Browser Events",
      description: "The event loop, and how events travel through the page.",
      items: [
        {
          title: "Event Loop",
          summary: "How one thread handles async work.",
          definition:
            "The Event Loop manages asynchronous operations and coordinates the Call Stack with task queues so JavaScript can handle non-blocking operations.",
          points: [
            "Timers and network calls are handled outside the main thread; their callbacks wait in a queue until the call stack is empty.",
            "<b>Order:</b> normal code, then all microtasks, then one task, then microtasks again.",
            "<b>Microtasks:</b> promise callbacks, code after <code>await</code>, <code>queueMicrotask</code>.",
            "<b>Tasks (macrotasks):</b> <code>setTimeout</code>, <code>setInterval</code>, clicks.",
            "<code>setTimeout(fn, 0)</code> means \"as soon as possible\", not \"now\".",
            "Long synchronous code blocks everything, including clicks.",
          ],
          diagram: `
<div class="dg">
  <div class="dg-steps">
    <div class="dg-step"><b>1. Call stack</b><small>normal code runs until empty</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step"><b>2. Microtasks</b><small>all promise callbacks</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step"><b>3. One task</b><small>setTimeout, click</small></div>
    <div class="dg-arrow">↺</div>
  </div>
  <p class="dg-cap">After each task, the loop goes back to microtasks.</p>
</div>`,
          example: `console.log('Start');                                   // Start
setTimeout(() => console.log('Timeout'), 0);            // Timeout
Promise.resolve().then(() => console.log('Promise'));   // Promise
console.log('End');                                     // End

// Printed order: Start, End, Promise, Timeout`,
        },
        {
          title: "Event Bubbling and Capturing",
          summary: "Plus stopPropagation and preventDefault.",
          definition:
            "<b>Event propagation</b> describes how an event travels through DOM elements.",
          points: [
            "<b>1. Capturing:</b> from the top of the page down to the target.",
            "<b>2. Target:</b> the element that was clicked.",
            "<b>3. Bubbling:</b> back up through the parents. Listeners use this by default.",
            "<code>stopPropagation()</code> stops the event travelling further.",
            "<code>preventDefault()</code> stops the browser's own action, such as opening a link or submitting a form. The event still travels.",
            "<b>Event delegation:</b> one listener on the parent handles all children, using <code>event.target</code>.",
          ],
          diagram: `
<div class="dg">
  <div class="dg-steps">
    <div class="dg-step"><b>Parent</b><small>capturing starts</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step gate"><b>Button</b><small>target</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step"><b>Parent</b><small>bubbling</small></div>
  </div>
  <p class="dg-cap">Capturing goes down, bubbling comes back up.</p>
</div>`,
          example: `parent.addEventListener('click', () => console.log('parent capture'), true);
parent.addEventListener('click', () => console.log('parent bubble'));
button.addEventListener('click', () => console.log('button'));
// Click the button: parent capture, button, parent bubble

link.addEventListener('click', (event) => {
  event.preventDefault(); // do not open the link
});

// Event delegation
list.addEventListener('click', (event) => {
  const item = event.target.closest('li');
  if (item) console.log(item.textContent);
});`,
        },
      ],
    },
  ],
});
