// 1. Memory Allocation
// JavaScript allocates memory automatically when values, objects, and functions are created.
const userName = "Anubhaw"; // Primitive value stored as part of the execution environment.
const user = { name: userName, skills: ["JavaScript", "Node.js"] }; // Object and array allocation.

console.log(user);

// 2. Garbage Collection
// When an object is no longer reachable from the running program, the garbage collector can reclaim it.
let temporaryData = { message: "This object will become unreachable" };
temporaryData = null; // The old object is now eligible for garbage collection.

// 3. Memory Leaks
// A memory leak occurs when unused data remains reachable and cannot be garbage-collected.
const cache = new Map();
cache.set("large-data", new Array(1000).fill("unused")); // Leak risk if entries are never removed.
cache.delete("large-data"); // Remove data that is no longer needed.

// Other common leak sources include accidental global variables, growing arrays, uncleared timers,
// and event listeners that are not removed when their related component is destroyed.
// Example cleanup: clearInterval(timerId); element.removeEventListener("click", handler);

// 4. Memory Management Best Practices
// - Keep variables scoped with const/let; avoid accidental globals.
// - Remove unused object properties, cache entries, event listeners, and timers.
// - Prefer bounded caches and release large references when work is complete.
// - Reuse objects where practical, but do not sacrifice readable, maintainable code.
// - Use browser DevTools or Node.js heap snapshots to investigate real memory growth.

// 5. Using Developer Tools to Find Memory Problems
// In Chrome or Edge DevTools, open Memory (or More tools > Memory) and take a Heap Snapshot.
// Compare snapshots before and after an operation; retained objects and their Retainers reveal leaks.
// Use Allocation instrumentation on timeline to find objects that keep increasing over time.
// For Node.js, run `node --inspect memory.js`, open chrome://inspect, and use the Memory panel similarly.
//
// Steps for recording memory:
// 1. Open DevTools, select the Memory tab, and choose "Allocation instrumentation on timeline".
// 2. Click Start, perform the user action several times, and wait for the page to become idle.
// 3. Click Stop, then inspect the recorded graph for continuously increasing allocations.
// 4. Take a heap snapshot before and after the action, then compare retained object counts and sizes.
// 5. Check Retainers to find the reference keeping unexpected objects alive, and fix that reference.