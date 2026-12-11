import { myVariable, add } from './file2.js';
console.log(myVariable); // Logs the value of myVariable from file2.js
console.log(add(2, 3)); // Logs the result of the add function from file2.js
import myDefault from './file2.js';
console.log(myDefault(8,9)); // Logs the default export from file2.js
import { myObject } from './file2.js';
console.log(myObject); // Logs the myObject export from file2.js