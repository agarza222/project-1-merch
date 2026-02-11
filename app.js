// Set initial order data with interactive pop-ups
let itemInput = prompt("What would you like to buy? (hoodie or shirt)"); 
let addLogo = confirm("Would you like to add a logo for $5.00?"); 
const TAX_RATE = 0.08;

// Clean up text input
let item = itemInput.toLowerCase(); 

// Determine base price based on item type using IF/ELSE
let basePrice;
if (item === "hoodie") {
    basePrice = 40.00;
} else if (item === "shirt") {
    basePrice = 20.00;
} else {
    basePrice = 0.00; // Case for if they type anything else
}

// Add extra fee for customization
let subtotal = basePrice;
if (addLogo === true) {
    subtotal = basePrice + 5.00;
}

// Calculate total with tax and format as currency
let total = (subtotal + (subtotal * TAX_RATE)).toFixed(2);

// Build the final message string
let receipt = "Order Summary: One " + item + ". Total with tax: $" + total + ".";

// Output results to the webpage
document.body.innerHTML = "<h1>" + receipt + "</h1>";