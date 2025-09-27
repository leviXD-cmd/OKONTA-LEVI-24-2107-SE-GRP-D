//this is an operator that is used to spread out contents in an array or object
//spread operator in arrays
let arr1 = [1, 2, 3]
let arr2 = [4, 5, 6]
let combinedArr = [...arr1, ...arr2]
console.log(combinedArr) // [1, 2, 3, 4, 5, 6]

//its also useed to pass values in functions
function add(a, b, c) {
  return a + b + c;
}

const nums = [1, 2, 3];
console.log(add(...nums)); // 6

//its also used to copy and merge objects
const user = { name: "David", age: 20 };
const update = { age: 21, city: "Lagos" };

const newUser = { ...user, ...update };
console.log(newUser);
// { name: "David", age: 21, city: "Lagos" }
