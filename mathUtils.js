// script.js

// ==========================================
// 1. CORE LOGIC METHODS
// ==========================================

function add(a, b) {
    return a + b;
}

function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a / b;
}


// ==========================================
// 2. DOM EVENT HANDLERS (Connecting to HTML)
// ==========================================

// Setup for Addition Event
document.getElementById('addBtn').addEventListener('click', () => {
    // Read values from the HTML inputs (and convert them from string strings to numbers)
    const val1 = Number(document.getElementById('num1').value);
    const val2 = Number(document.getElementById('num2').value);
    
    // Call our core method
    const finalSum = add(val1, val2);
    
    // Display the value back on screen
    document.getElementById('addResult').textContent = `Result: ${finalSum}`;
});

// Setup for Division Event with Try/Catch Block
document.getElementById('divideBtn').addEventListener('click', () => {
    const val1 = Number(document.getElementById('dividend').value);
    const val2 = Number(document.getElementById('divisor').value);
    const resultBox = document.getElementById('divideResult');
    
    try {
        // Attempt to call the logic function
        const finalQuotient = divide(val1, val2);
        resultBox.style.color = "black";
        resultBox.textContent = `Result: ${finalQuotient}`;
    } catch (error) {
        // Catch errors if the divider is 0 and show the error message in red text
        resultBox.style.color = "red";
        resultBox.textContent = `Error Catch: ${error.message}`;
    }
});