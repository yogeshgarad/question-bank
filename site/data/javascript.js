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
  ],
});
