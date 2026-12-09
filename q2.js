
let num = Number(prompt("Enter a number:"));

// 1. Positive, Negative or Zero
if (num > 0) {
    console.log("Number is Positive");
}
else if (num < 0) {
    console.log("Number is Negative");
}
else {
    console.log("Number is Zero");
}

// 2. Even or Odd
if (num !== 0) {
    if (num % 2 === 0) {
        console.log("Number is Even");
    }
    else {
        console.log("Number is Odd");
    }
}

// 3. Divisible by both 3 and 5
if (num % 3 === 0 && num % 5 === 0) {
    console.log("Divisible by both 3 and 5");
}
else {
    console.log("Not divisible by both 3 and 5");
}

// 4. Two-digit, Three-digit or Other
let temp = num;

if (temp < 0) {
    temp = -temp;
}

if (temp >= 10 && temp <= 99) {
    console.log("Two-digit number");
}
else if (temp >= 100 && temp <= 999) {
    console.log("Three-digit number");
}
else {
    console.log("Other number");
}
