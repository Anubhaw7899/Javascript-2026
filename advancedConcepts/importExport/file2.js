export const myVariable = "Hello World";

export  function add(a, b) {
    return a + b;
}

//default means this is the value that will be imported when no specific import is mentioned, e.g., import myDefault from './file2.js';
export const myObject = {
    key1: "value1",
    key2: "value2"
};

export default  function(a, b) {
    return a * b;
}