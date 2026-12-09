
let units = Number(prompt("Enter total units consumed:"));

let electricityCharges = 0;
let surcharge = 0;
let finalBill = 0;

if (isNaN(units) || units < 0) {
    console.log("Invalid input");
}
else {
    if (units <= 100) {
        electricityCharges = units * 2;
    }
    else if (units <= 200) {
        electricityCharges = (100 * 2) + ((units - 100) * 3);
    }
    else {
        electricityCharges = (100 * 2) + (100 * 3) + ((units - 200) * 5);
    }

    if (electricityCharges > 1000) {
        surcharge = electricityCharges * 0.05;
    }

    finalBill = electricityCharges + surcharge;

    console.log("Units consumed: " + units);
    console.log("Electricity charges: ₹" + electricityCharges);
    console.log("Surcharge: ₹" + surcharge);
    console.log("Final bill: ₹" + finalBill);
}
