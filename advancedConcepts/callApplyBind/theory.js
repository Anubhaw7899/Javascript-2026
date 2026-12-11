// Why do we need call(), apply(), and bind()?
// They let us manually set the `this` value when a function is called.
// They help us reuse functions with different objects and preserve context in callbacks.
// 4. In simple words, call(), apply(), and bind() help control the value of `this`.

// Method borrowing means using a method belonging to one object with another object, without copying the method.
// This is commonly done using call() or apply() to invoke the method with a different `this` context.
// call()
// 1. Calls the function immediately with a selected `this` value.
// 2. Accepts function arguments one by one: fn.call(object, arg1, arg2).
// 3. It is useful for borrowing a method from another object.
// 4. In simple words, call() controls `this` and executes the function immediately.

// apply()
// 1. Calls the function immediately with a selected `this` value.
// 2. Accepts function arguments as an array: fn.apply(object, [arg1, arg2]).
// 3. It is useful when the function arguments are already stored in an array.
// 4. In simple words, apply() controls `this` and executes the function immediately, passing arguments as an array.

// bind()
// 1. Returns a new function with a permanently assigned `this` value.
// 2. Calls the new function later, which is useful for callbacks and event handlers.
// 3. It can preset arguments that will be used when the new function is called.
// 4. In simple words, bind() controls `this` for a new function that runs later.

// Simple examples
function greet(message) {
  console.log(`${message}, ${this.name}`);
}

const user = { name: "Anubhaw" };

// call(): executes greet immediately and passes arguments separately.
greet.call(user, "Hello"); // Hello, Anubhaw

// apply(): executes greet immediately and passes arguments in an array.
greet.apply(user, ["Hi"]); // Hi, Anubhaw

// bind(): creates a new function that can be executed later.
const boundGreet = greet.bind(user, "Welcome");
boundGreet(); // Welcome, Anubhaw

// Medium example: borrowing a method defined inside another object.
const employee = {
  name: "Anubhaw",
  role: "Developer",
  introduce(company) {
    console.log(`${this.name} is a ${this.role} at ${company}`);
  }
};

const manager = {
  name: "Priya",
  role: "Manager"
};

// The introduce() method belongs to employee but uses manager as `this`.
employee.introduce.call(manager, "Tech Corp");
employee.introduce.apply(manager, ["Tech Corp"]);

const managerIntroduction = employee.introduce.bind(manager, "Tech Corp");
managerIntroduction();