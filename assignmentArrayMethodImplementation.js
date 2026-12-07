let fruits = ["apple", "banana","mango","orange"];

// 1. Use push() to add elements into an array
// push() adds element at the END
console.log(fruits.push("kiwi","muskmelon"));
console.log(fruits);


// 2. Use pop() to remove the last element
// pop() removes element from the END and returns it
console.log(fruits.pop()); // orange
console.log(fruits);


// 3. Use shift() to remove the first element
// shift() removes element from the START
console.log(fruits.shift()); 
console.log(fruits);

// 4. Use unshift() to add an element at the beginning
// unshift() adds element at the START
console.log(fruits.unshift("avacado"));

// 5. Use includes() to check whether an element exists
// includes() returns true / false
console.log(fruits.includes("blueberry"));
console.log(fruits.includes("strawberry"));

// 6. Use indexOf() to find the position of an element
// indexOf() returns index number, or -1 if not found
console.log(fruits.indexOf("mango"));
console.log(fruits.indexOf("kiwi"));

// 7. Use join() to convert array into string
let fruitsString = fruits.join(", ");
console.log(fruits.join("'w'a't'ermelon"));
console.log(fruitsString);


// 8. Use reverse() to reverse the array
console.log(fruits.reverse());


// 9. Use sort() to sort the array
console.log(fruits.sort());


