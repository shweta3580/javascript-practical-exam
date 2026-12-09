
let n = Number(prompt("Enter a number:"));

console.log("Increasing Pattern:");

// First pattern
for (let i = 1; i <= n; i++) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        row = row + j;
    }

    console.log(row);
}

console.log("Decreasing Pattern:");

// Reverse pattern
for (let i = n; i >= 1; i--) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        row = row + j;
    }

    console.log(row);
}
