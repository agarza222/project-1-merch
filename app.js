// Set initial order data
let itemInput = "hOoDiE"; 
let addLogo = true;
const TAX_RATE = 0.08;

// Clean up text input
let item = itemInput.toLowerCase(); 

// Determine base price based on item type
let basePrice;
switch (item) {
    case "hoodie":
        basePrice = 40.00;
        break;
    default:
        basePrice = 20.00;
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

// Output results to the console and the webpage
console.log(receipt);
document.body.innerHTML = "<h1>" + receipt + "</h1>";