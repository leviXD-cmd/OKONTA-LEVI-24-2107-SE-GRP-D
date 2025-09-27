//modules in js are basically functions that are executed once when they are imported
//and they can export variables, functions, classes, etc. to be used in other files

// A simple function that adds two numbers
function add(a, b) {
  return a + b;
}

// Using the function
console.log(add(2, 3)); // 5


// this code can now be used in other files by using the import and export statements
// for example, to export the add function, you would write:
// export { add };