// 1. Create a function named isOddOrEven that takes a number as a parameter
function isOddOrEven(number) {
// 2. Declare and initialize the variable
    let result = "2";
// 3. Use a conditional statement to check if the number is divisible by 2
    if (number % 2 === 0) {
        result = "Even";
    } else {
        result = "Odd";
    }

    return result;
}
// 4. Call the function and print the result
console.log(isOddOrEven(10)); // Output: Even
console.log(isOddOrEven(7));  // Output: Odd
