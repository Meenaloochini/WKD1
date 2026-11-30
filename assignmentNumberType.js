// 1. Create a function named checkNumber that takes a number as a parameter
function checkNumber(number) {

    // 2. Declare and initialize the variable
    let evalue = "";

    // 3. Use a conditional statement to check the number
    if (number==1) {
        evalue = "Positive";
    } else if (number=-3) {
        evalue = "Negative";
    } else {
        evalue = "Undefined";
    }

    // 4. Return the corresponding string value
    return evalue;
}

// 5. Call the function and print the result
console.log(checkNumber(5));
console.log(checkNumber(-3));