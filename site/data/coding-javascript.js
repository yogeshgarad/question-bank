// Coding tab > JavaScript coding (load after coding.js).
// Item: { title, summary, definition (the question), example (calls + expected result),
//         solution (hidden until opened), points (approach, shown with the solution) }
window.QB_SECTIONS.find((s) => s.id === "coding").tabs.push({
  id: "javascript",
  label: "JavaScript Coding",
  description: "Most asked JavaScript coding round questions. Write your own answer first, then open the solution.",
  groups: [
  {
    title: "Strings and Numbers",
    description: "Common warm-up questions.",
    items: [
      {
        title: "Reverse a String",
        summary: "Without using reverse().",
        definition: "Write a function that reverses a string without the built-in <code>reverse()</code> method.",
        example: `reverseString('angular'); // 'ralugna'`,
        solution: `function reverseString(str) {
  let result = '';
  for (let i = str.length - 1; i >= 0; i--) {
    result += str[i];
  }
  return result;
}

// Built-in way
// str.split('').reverse().join('')`,
        points: ["Loop from the last character to the first and build a new string.", "Time O(n)."],
      },
      {
        title: "Palindrome Check",
        summary: "Same forwards and backwards.",
        definition: "Check whether a string reads the same from both sides. Ignore upper/lower case.",
        example: `isPalindrome('Madam'); // true
isPalindrome('hello'); // false`,
        solution: `function isPalindrome(str) {
  const s = str.toLowerCase();
  let left = 0;
  let right = s.length - 1;
  while (left < right) {
    if (s[left] !== s[right]) return false;
    left++;
    right--;
  }
  return true;
}`,
        points: ["<b>Two pointers</b>: compare from both ends and stop at the first mismatch.", "Time O(n)."],
      },
      {
        title: "Count Vowels",
        summary: "Count a, e, i, o, u.",
        definition: "Count how many vowels are in a string.",
        example: `countVowels('Interview'); // 4`,
        solution: `function countVowels(str) {
  let count = 0;
  for (const ch of str.toLowerCase()) {
    if ('aeiou'.includes(ch)) count++;
  }
  return count;
}`,
        points: ["Convert to lowercase once, then check each character.", "Time O(n)."],
      },
      {
        title: "Character Frequency",
        summary: "Count each character.",
        definition: "Return an object with the number of times each character appears.",
        example: `charCount('hello'); // { h: 1, e: 1, l: 2, o: 1 }`,
        solution: `function charCount(str) {
  const count = {};
  for (const ch of str) {
    count[ch] = (count[ch] || 0) + 1;
  }
  return count;
}`,
        points: ["<code>count[ch] || 0</code> gives 0 the first time a character is seen.", "This counting pattern solves many other questions. Time O(n)."],
      },
      {
        title: "First Non-Repeating Character",
        summary: "First character that appears once.",
        definition: "Find the first character that appears only once. Return <code>null</code> if there is none.",
        example: `firstUnique('swiss'); // 'w'
firstUnique('aabb'); // null`,
        solution: `function firstUnique(str) {
  const count = {};
  for (const ch of str) count[ch] = (count[ch] || 0) + 1;
  for (const ch of str) {
    if (count[ch] === 1) return ch;
  }
  return null;
}`,
        points: ["First loop counts, second loop finds the first count of 1.", "Time O(n), better than a nested loop O(n&sup2;)."],
      },
      {
        title: "Anagram Check",
        summary: "Same letters, different order.",
        definition: "Check whether two strings contain the same letters in a different order.",
        example: `isAnagram('listen', 'silent'); // true
isAnagram('hello', 'world'); // false`,
        solution: `function isAnagram(a, b) {
  if (a.length !== b.length) return false;
  const sort = (s) => s.toLowerCase().split('').sort().join('');
  return sort(a) === sort(b);
}`,
        points: ["Sort both strings and compare. Time O(n log n).", "Follow-up: compare character counts instead for O(n)."],
      },
      {
        title: "Capitalize Each Word",
        summary: "First letter of every word.",
        definition: "Make the first letter of every word uppercase.",
        example: `capitalize('learn angular daily'); // 'Learn Angular Daily'`,
        solution: `function capitalize(sentence) {
  return sentence
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}`,
        points: ["split &rarr; map &rarr; join. <code>charAt(0)</code> is safe for empty words (extra spaces)."],
      },
      {
        title: "FizzBuzz",
        summary: "Classic warm-up question.",
        definition: "For 1 to n: return <code>Fizz</code> for multiples of 3, <code>Buzz</code> for multiples of 5, <code>FizzBuzz</code> for both, otherwise the number.",
        example: `fizzBuzz(5); // [1, 2, 'Fizz', 4, 'Buzz']`,
        solution: `function fizzBuzz(n) {
  const result = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) result.push('FizzBuzz');
    else if (i % 3 === 0) result.push('Fizz');
    else if (i % 5 === 0) result.push('Buzz');
    else result.push(i);
  }
  return result;
}`,
        points: ["Check 15 (both) <b>first</b>, otherwise it never reaches <code>FizzBuzz</code>."],
      },
      {
        title: "Prime Number",
        summary: "Divisible only by 1 and itself.",
        definition: "Check whether a number is prime.",
        example: `isPrime(7); // true
isPrime(9); // false
isPrime(1); // false`,
        solution: `function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}`,
        points: ["Checking up to the square root is enough: O(&radic;n)."],
      },
      {
        title: "Factorial and Fibonacci",
        summary: "Recursion and loop.",
        definition: "Write the factorial of n using recursion, and the first n Fibonacci numbers using a loop.",
        example: `factorial(5); // 120
fibonacci(7); // [0, 1, 1, 2, 3, 5, 8]`,
        solution: `function factorial(n) {
  if (n <= 1) return 1;          // base case stops the recursion
  return n * factorial(n - 1);
}

function fibonacci(n) {
  const result = [];
  let a = 0;
  let b = 1;
  for (let i = 0; i < n; i++) {
    result.push(a);
    [a, b] = [b, a + b];
  }
  return result;
}`,
        points: ["Always mention the <b>base case</b> in recursion.", "The Fibonacci loop is O(n); plain recursion is exponential, O(2<sup>n</sup>)."],
      },
    ],
  },
  {
    title: "Arrays and Objects",
    description: "Very common in frontend coding rounds.",
    items: [
      {
        title: "Remove Duplicates",
        summary: "With and without Set.",
        definition: "Remove duplicate values from an array, first with <code>Set</code> and then without it.",
        example: `unique([1, 2, 2, 3, 1]); // [1, 2, 3]
uniqueManual([1, 2, 2, 3, 1]); // [1, 2, 3]`,
        solution: `const unique = (arr) => [...new Set(arr)];

// Without Set
function uniqueManual(arr) {
  const result = [];
  for (const item of arr) {
    if (!result.includes(item)) result.push(item);
  }
  return result;
}`,
        points: ["<code>Set</code> is O(n); the <code>includes</code> version is O(n&sup2;)."],
      },
      {
        title: "Second Largest Number",
        summary: "Without sorting.",
        definition: "Find the second largest distinct number in an array without sorting it. Return <code>null</code> if there is none.",
        example: `secondLargest([10, 5, 20, 20, 8]); // 10
secondLargest([5, 5]); // null`,
        solution: `function secondLargest(arr) {
  let first = -Infinity;
  let second = -Infinity;
  for (const n of arr) {
    if (n > first) {
      second = first;
      first = n;
    } else if (n > second && n < first) {
      second = n;
    }
  }
  return second === -Infinity ? null : second;
}`,
        points: ["One loop, two variables: O(n).", "<code>n &lt; first</code> handles duplicates of the largest number."],
      },
      {
        title: "Two Sum",
        summary: "Two numbers that add up to a target.",
        definition: "Return the indexes of the two numbers that add up to the target.",
        example: `twoSum([2, 7, 11, 15], 9); // [0, 1]`,
        solution: `function twoSum(nums, target) {
  const seen = new Map();        // value -> index
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
}`,
        points: ["Store numbers already seen in a <code>Map</code> and look up the missing part.", "O(n) instead of the nested loop O(n&sup2;)."],
      },
      {
        title: "Flatten a Nested Array",
        summary: "Without flat().",
        definition: "Flatten an array nested to any depth, without <code>flat(Infinity)</code>.",
        example: `flatten([1, [2, [3, [4]]]]); // [1, 2, 3, 4]`,
        solution: `function flatten(arr) {
  const result = [];
  for (const item of arr) {
    if (Array.isArray(item)) result.push(...flatten(item));
    else result.push(item);
  }
  return result;
}`,
        points: ["<b>Recursion</b>: if the item is an array, flatten it too."],
      },
      {
        title: "Missing Number",
        summary: "One number missing from 1 to n.",
        definition: "An array holds the numbers 1 to n with one missing. Find it.",
        example: `missingNumber([1, 2, 4, 5]); // 3`,
        solution: `function missingNumber(arr) {
  const n = arr.length + 1;
  const expected = (n * (n + 1)) / 2;
  const actual = arr.reduce((sum, x) => sum + x, 0);
  return expected - actual;
}`,
        points: ["Expected sum minus actual sum. O(n), and no sorting needed."],
      },
      {
        title: "Move Zeros to the End",
        summary: "Keep the order of the others.",
        definition: "Move all zeros to the end of the same array, keeping the order of the other numbers.",
        example: `moveZeros([0, 1, 0, 3, 12]); // [1, 3, 12, 0, 0]`,
        solution: `function moveZeros(arr) {
  let pos = 0;                   // where the next non-zero goes
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
      [arr[pos], arr[i]] = [arr[i], arr[pos]];
      pos++;
    }
  }
  return arr;
}`,
        points: ["Two pointers, in place: O(n) time, O(1) space."],
      },
      {
        title: "Sort Without sort()",
        summary: "Bubble sort.",
        definition: "Sort numbers in ascending order without the built-in <code>sort()</code>.",
        example: `bubbleSort([5, 1, 4, 2]); // [1, 2, 4, 5]`,
        solution: `function bubbleSort(input) {
  const arr = [...input];        // do not change the original
  for (let i = 0; i < arr.length - 1; i++) {
    let swapped = false;
    for (let j = 0; j < arr.length - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }
    if (!swapped) break;         // already sorted
  }
  return arr;
}`,
        points: ["Each pass moves the largest remaining value to the end. O(n&sup2;).", "Common trap: <code>[2, 10].sort()</code> gives <code>[10, 2]</code> because it sorts as strings; use <code>sort((a, b) =&gt; a - b)</code>."],
      },
      {
        title: "Group By",
        summary: "Group objects by a key.",
        definition: "Group an array of objects by the value of a property.",
        example: `const people = [
  { name: 'Raj', city: 'Pune' },
  { name: 'Amit', city: 'Mumbai' },
  { name: 'Neha', city: 'Pune' },
];
console.log(Object.keys(groupBy(people, 'city')));   // ['Pune', 'Mumbai']
console.log(groupBy(people, 'city').Pune.length);    // 2`,
        solution: `function groupBy(arr, key) {
  return arr.reduce((groups, item) => {
    const value = item[key];
    if (!groups[value]) groups[value] = [];
    groups[value].push(item);
    return groups;
  }, {});
}`,
        points: ["A very common <code>reduce</code> question.", "Newer JavaScript has <code>Object.groupBy(arr, (item) =&gt; item.city)</code>."],
      },
      {
        title: "Valid Brackets",
        summary: "Stack question.",
        definition: "Check that every bracket is closed in the correct order.",
        example: `isValid('{[()]}'); // true
isValid('(]'); // false
isValid('(('); // false`,
        solution: `function isValid(str) {
  const pairs = { ')': '(', ']': '[', '}': '{' };
  const stack = [];
  for (const ch of str) {
    if ('([{'.includes(ch)) stack.push(ch);
    else if (pairs[ch] && stack.pop() !== pairs[ch]) return false;
  }
  return stack.length === 0;
}`,
        points: ["Push opening brackets; each closing one must match the last opened.", "The stack must be empty at the end."],
      },
    ],
  },
  {
    title: "Functions, Polyfills and Async",
    description: "Closures, this and promises in practice.",
    items: [
      {
        title: "Debounce",
        summary: "Run after the calls stop.",
        definition: "Write <code>debounce(fn, delay)</code>: the function runs only after no calls have happened for <code>delay</code> ms. Example use: a search box.",
        example: `const search = debounce((text) => console.log('API: ' + text), 300);
search('a');
search('an');
search('ang');   // only 'API: ang' is logged, 300 ms later`,
        solution: `function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}`,
        points: ["Every call cancels the previous timer. <code>timer</code> is remembered through a <b>closure</b>.", "In Angular, use RxJS <code>debounceTime(300)</code>."],
      },
      {
        title: "Throttle",
        summary: "Run at most once per interval.",
        definition: "Write <code>throttle(fn, limit)</code>: the function runs at most once every <code>limit</code> ms. Example use: scroll or resize.",
        example: `const onScroll = throttle(() => console.log('scroll'), 1000);
onScroll();   // logs 'scroll'
onScroll();   // ignored: less than 1 second has passed`,
        solution: `function throttle(fn, limit) {
  let waiting = false;
  return function (...args) {
    if (waiting) return;
    fn.apply(this, args);
    waiting = true;
    setTimeout(() => (waiting = false), limit);
  };
}`,
        points: ["<b>Debounce</b> waits until calls stop; <b>throttle</b> runs at a steady rate during the calls."],
      },
      {
        title: "Currying: sum(1)(2)(3)",
        summary: "Functions returning functions.",
        definition: "Make <code>sum(1)(2)(3)</code> work, then write a general <code>curry()</code> function.",
        example: `sum(1)(2)(3); // 6
curry((a, b, c) => a + b + c)(1)(2, 3); // 6`,
        solution: `const sum = (a) => (b) => (c) => a + b + c;

function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) return fn(...args);
    return (...more) => curried(...args, ...more);
  };
}`,
        points: ["<code>fn.length</code> is the number of parameters; keep collecting until there are enough."],
      },
      {
        title: "Memoize",
        summary: "Cache results.",
        definition: "Write <code>memoize(fn)</code> that remembers results, so the same input is not calculated twice.",
        example: `const square = memoize((n) => {
  console.log('calculating');
  return n * n;
});
console.log(square(4));   // 'calculating', then 16
console.log(square(4));   // 16 (from the cache)`,
        solution: `function memoize(fn) {
  const cache = new Map();
  return function (...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}`,
        points: ["Uses a closure to keep the <code>cache</code>.", "Only suits pure functions whose arguments can be turned into JSON."],
      },
      {
        title: "Deep Clone",
        summary: "Copy nested objects.",
        definition: "Copy an object so that changing nested values in the copy does not affect the original.",
        example: `const a = { user: { name: 'Raj' }, tags: [1, 2] };
const b = deepClone(a);
b.user.name = 'Amit';
console.log(a.user.name);   // 'Raj'`,
        solution: `function deepClone(value) {
  if (value === null || typeof value !== 'object') return value;
  if (Array.isArray(value)) return value.map((v) => deepClone(v));
  const copy = {};
  for (const key of Object.keys(value)) {
    copy[key] = deepClone(value[key]);
  }
  return copy;
}

// Built-in: structuredClone(obj)`,
        points: ["Spread <code>{ ...obj }</code> copies only the first level (<b>shallow</b>).", "<code>JSON.parse(JSON.stringify(obj))</code> loses functions and <code>undefined</code>, and turns dates into strings.", "This simple version does not handle Date, Map or circular references; <code>structuredClone</code> does."],
      },
      {
        title: "Polyfill: map, filter, reduce",
        summary: "Write your own array methods.",
        definition: "Write your own versions of <code>map</code>, <code>filter</code> and <code>reduce</code>.",
        example: `[1, 2, 3].myMap((x) => x * 2); // [2, 4, 6]
[1, 2, 3, 4].myFilter((x) => x % 2 === 0); // [2, 4]
[1, 2, 3].myReduce((sum, x) => sum + x, 0); // 6
[1, 2, 3].myReduce((sum, x) => sum + x); // 6`,
        solution: `Array.prototype.myMap = function (cb) {
  const result = [];
  for (let i = 0; i < this.length; i++) result.push(cb(this[i], i, this));
  return result;
};

Array.prototype.myFilter = function (cb) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (cb(this[i], i, this)) result.push(this[i]);
  }
  return result;
};

Array.prototype.myReduce = function (cb, initial) {
  let i = 0;
  let acc = initial;
  if (arguments.length < 2) acc = this[i++];   // no initial value
  for (; i < this.length; i++) acc = cb(acc, this[i], i, this);
  return acc;
};`,
        points: ["Use a normal <code>function</code>, not an arrow, so <code>this</code> is the array."],
      },
      {
        title: "Polyfill: Promise.all",
        summary: "Wait for all promises.",
        definition: "Write your own <code>Promise.all</code>: resolve with all results in order, or reject as soon as one fails.",
        example: `promiseAll([Promise.resolve(1), 2, Promise.resolve(3)])
  .then((r) => console.log(r));   // [1, 2, 3]
promiseAll([Promise.resolve(1), Promise.reject('failed')])
  .catch((e) => console.log(e));  // 'failed'`,
        solution: `function promiseAll(promises) {
  return new Promise((resolve, reject) => {
    const results = [];
    let done = 0;
    if (promises.length === 0) return resolve(results);
    promises.forEach((p, i) => {
      Promise.resolve(p).then((value) => {
        results[i] = value;            // keep the order
        done++;
        if (done === promises.length) resolve(results);
      }, reject);
    });
  });
}`,
        points: ["Use <code>results[i]</code>, not <code>push</code>, because promises can finish in any order.", "<code>Promise.resolve(p)</code> also handles plain values."],
      },
      {
        title: "Sleep and Retry",
        summary: "async/await practice.",
        definition: "Write <code>sleep(ms)</code>, then <code>retry(fn, times)</code> that calls an async function again if it fails.",
        example: `const users = await retry(() => fetchUsers(), 3);
// tries up to 3 times, then throws the last error`,
        solution: `const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function retry(fn, times, delay = 500) {
  for (let attempt = 1; attempt <= times; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (attempt === times) throw err;
      await sleep(delay);
    }
  }
}`,
        points: ["<code>return await</code> is needed inside <code>try</code>, otherwise the error is not caught here."],
      },
    ],
  },
  {
    title: "Predict the Output",
    description: "Say the output and the reason before opening the answer.",
    items: [
      {
        title: "setTimeout in a Loop",
        summary: "var vs let.",
        definition: "What does this print?",
        example: `for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log('var', i), 0);
}
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log('let', j), 0);
}`,
        solution: `var 3
var 3
var 3
let 0
let 1
let 2`,
        points: ["<code>var</code>: one shared variable, already 3 when the callbacks run.", "<code>let</code>: a new variable for each loop turn."],
      },
      {
        title: "Event Loop Order",
        summary: "Sync, microtask, macrotask.",
        definition: "In what order are these printed?",
        example: `console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
(async () => {
  console.log('4');
  await null;
  console.log('5');
})();
console.log('6');`,
        solution: `1
4
6
3
5
2`,
        points: ["Synchronous code first: 1, 4, 6. An async function runs synchronously until its first <code>await</code>.", "Then <b>microtasks</b> (promises, code after await): 3, 5.", "Then <b>macrotasks</b> (<code>setTimeout</code>): 2."],
      },
      {
        title: "Hoisting",
        summary: "var, let and functions.",
        definition: "What does this print?",
        example: `console.log(a);
var a = 10;

greet();
function greet() { console.log('hi'); }

try {
  console.log(b);
  let b = 20;
} catch (e) {
  console.log(e.name);
}`,
        solution: `undefined
hi
ReferenceError`,
        points: ["<code>var</code> is hoisted with the value <code>undefined</code>.", "Function declarations are hoisted completely.", "<code>let</code> cannot be used before its line (temporal dead zone)."],
      },
      {
        title: "this in Regular vs Arrow",
        summary: "Who calls the function?",
        definition: "What does this print?",
        example: `const user = {
  name: 'Raj',
  regular() { return this.name; },
  withArrow() {
    const arrow = () => this.name;
    return arrow();
  },
};
console.log(user.regular());
console.log(user.withArrow());

const obj = { name: 'Amit', regular: user.regular };
console.log(obj.regular());`,
        solution: `Raj
Raj
Amit`,
        points: ["Regular function: <code>this</code> is the object before the dot, so <code>obj.regular()</code> gives Amit.", "Arrow function: takes <code>this</code> from the surrounding function."],
      },
      {
        title: "Type Coercion",
        summary: "==, + and typeof.",
        definition: "What does each line print?",
        example: `console.log(1 + '2');
console.log('5' - 2);
console.log(0 == '');
console.log(0 === '');
console.log(null == undefined);
console.log([] == false);
console.log(typeof null);
console.log(NaN === NaN);`,
        solution: `12
3
true
false
true
true
object
false`,
        points: ["<code>+</code> with a string joins; <code>-</code> converts to numbers.", "<code>==</code> converts types, <code>===</code> does not: prefer <code>===</code>.", "Use <code>Number.isNaN()</code> to check for NaN."],
      },
      {
        title: "Closure Counter",
        summary: "Private data.",
        definition: "What does this print?",
        example: `function counter() {
  let count = 0;
  return () => ++count;
}
const a = counter();
const b = counter();
console.log(a(), a(), b());`,
        solution: `1 2 1`,
        points: ["Each <code>counter()</code> call creates its own <code>count</code>, remembered by the returned function."],
      },
    ],
  },
  ],
});
