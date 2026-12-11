function third() {
  console.log("Inside third");
}

function second() {
  third(); // call stack: third -> second -> global
  console.log("Inside second");
}

function first() {
  second(); // call stack: second -> first -> global
  console.log("Inside first");
}

first(); // functions are pushed when called and popped when they finish