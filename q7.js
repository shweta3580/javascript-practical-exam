
let customerName = prompt("Enter customer name:");

let numberOfProducts = Number(prompt("Enter number of products:"));

let totalAmount = 0;
let totalQuantity = 0;
let discount = 0;
let additionalDiscount = 0;
let finalAmount = 0;

for (let i = 1; i <= numberOfProducts; i++) {

    let productName = prompt("Enter product name:");
    let price = Number(prompt("Enter product price:"));
    let quantity = Number(prompt("Enter quantity:"));

    let productTotal = price * quantity;

    totalAmount = totalAmount + productTotal;
    totalQuantity = totalQuantity + quantity;

    console.log("Product: " + productName);
    console.log("Product Total: ₹" + productTotal);
}

// Calculate discount
if (totalAmount < 1000) {
    discount = 0;
}
else if (totalAmount < 5000) {
    discount = totalAmount * 0.05;
}
else if (totalAmount < 10000) {
    discount = totalAmount * 0.10;
}
else {
    discount = totalAmount * 0.15;
}

// Additional discount
if (totalQuantity > 5) {
    additionalDiscount = 100;
}

// Calculate final amount
finalAmount = totalAmount - discount - additionalDiscount;

// Display bill summary
console.log("Customer Name: " + customerName);
console.log("Total Products: " + totalQuantity);
console.log("Total Amount: ₹" + totalAmount);
console.log("Discount: ₹" + discount);
console.log("Additional Discount: ₹" + additionalDiscount);
console.log("Final Amount: ₹" + finalAmount);

// Customer category
if (finalAmount > 10000) {
    console.log("Customer Category: Premium Customer");
}
else {
    console.log("Customer Category: Regular Customer");
}
