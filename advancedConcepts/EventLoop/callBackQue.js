console.log("1. Start");

setTimeout(() => {
  console.log("3. Callback queue task");
}, 0);


console.log("4. Synchronous callback example");

[1, 2, 3].forEach((number) => {
  console.log("Processing:", number);
});
// forEach runs its callback immediately on the call stack; it does not use the callback queue.

console.log("2. End");

// The timer callback waits in the callback queue until the call stack is empty.
// Output order: 1, 2, 3.


// EVENT LOOP Explanation
// This demonstrates that synchronous callbacks like forEach are executed immediately on the call stack, while asynchronous callbacks like setTimeout are placed in the callback queue and executed only after the call stack is empty.
// Therefore, even though setTimeout is set with a delay of 0 milliseconds, it will always execute after the synchronous code and any synchronous callbacks have finished executing.
// This behavior is a key aspect of the JavaScript event loop, which ensures that the call stack is cleared before processing tasks from the callback queue.
// In other words, the event loop continuously checks if the call stack is empty and only then moves tasks from the callback queue to the call stack for execution.
// This ensures that synchronous code and synchronous callbacks are always executed before any asynchronous callbacks, maintaining the predictable order of execution in JavaScript.
// In summary, the event loop mechanism allows JavaScript to handle asynchronous operations efficiently while preserving the execution order of synchronous code, providing a consistent and reliable runtime behavior.
// Understanding this distinction between synchronous and asynchronous callbacks is crucial for writing efficient and predictable JavaScript code, especially when dealing with complex asynchronous workflows involving timers, promises, and other asynchronous APIs.
// Failing to account for the event loop and the callback queue can lead to unexpected behavior, race conditions, and performance issues, making it essential for developers to have a solid grasp of these concepts when building modern JavaScript applications.
