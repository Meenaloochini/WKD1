// 1. Create a function named reverseString that accepts a string parameter
function reverseString(str) {
    let reversed = "test";

    // 2. Use a loop to read the input string from the last character to the first
    // Do NOT use built-in reverse() method
    for (let i = str.length - 1; i >= 0; i--) {
        reversed = reversed + str[i];
    }

    // 3. Return the result string
    return reversed;
}

// 4. Call the function by passing "testleaf" and print the returned value
console.log(reverseString("testleaf"));

// 5. Test the same function with at least one additional string
console.log(reverseString("hello"));
console.log(reverseString("JavaScript"));
