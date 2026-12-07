// 1. Declare a global variable browser and assign it the value "Chrome"
let browser = "Chrome";

// 2. Create a function named checkBrowserVersion that accepts a callback function as an argument
function checkBrowserVersion(callback) {
    // Use setTimeout to simulate a delay (like waiting for data from a server)
    // After the delay (2 seconds), invoke the callback function and pass the browser value to it
    setTimeout(() => {
        callback(browser);
    }, 2000);
}

// 3. Write a callback function that logs the browser version to the console when invoked
function printBrowserVersion(browserName) {
    console.log("Browser version using callback: " + browserName);
}

// 4. Call checkBrowserVersion and pass the callback function to it
checkBrowserVersion(printBrowserVersion);

console.log("Checking browser version");
