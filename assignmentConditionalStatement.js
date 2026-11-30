// a) elaunchBrowser function - uses if-else
function elaunchBrowser(ebrowserName) {
    if (ebrowserName === "chrome") {
        console.log("Launching Chrome browser...");
    } else if (ebrowserName === "firefox") {
        console.log("Launching Firefox browser...");
    } else if (ebrowserName === "edge") {
        console.log("Launching Edge browser...");
    } else {
        console.log("Launching Chrome browser... (default)");
    }
}

// b) runTests function - uses switch case
function runTests(testType) {
    switch (testType) {
        case "smoke":
            console.log("Running Smoke tests...");
            break;
        case "sanity":
            console.log("Running Sanity tests...");
            break;
        case "regression":
            console.log("Running Regression tests...");
            break;
        default:
            console.log("Running Smoke tests... (default)");
            break;
    }
}

// Call the functions
elaunchBrowser("chrome");
elaunchBrowser("firefox");
elaunchBrowser("safari");

runTests("smoke");
runTests("sanity");
runTests("regression");
runTests("performance");