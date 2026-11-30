const browserVersion = "Chrome";

function getBrowserVersion() {
    if (browserVersion === "Chrome") {
        // Same line, just change var -> let
        let browserVersion = "Firefox";
    }
    // Print inside function (outside block)
    console.log("Inside Function: " + browserVersion);
}

getBrowserVersion();
console.log("Outside Function (Global): " + browserVersion);