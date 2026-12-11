console.log("1. Synchronous code");

setTimeout(() => {
  console.log("4. Timer task");
}, 0);

Promise.resolve().then(() => {
  console.log("3. Promise microtask");
});

console.log("2. Synchronous code");

//Output order:
// 1. "1. Synchronous code"
// 2. "2. Synchronous code"
// 3. "3. Promise microtask"
// 4. "4. Timer task"

// It demonstrates that:
// 1. Synchronous code executes first.
// 2. Promise microtasks execute next.
// 3. Timer tasks execute after microtasks.