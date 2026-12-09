
let username = prompt("Enter your username:");

let valid = true;
let hasNumber = false;

// 1. Check minimum length
if (username.length < 5) {
    console.log("Invalid: Username must contain at least 5 characters.");
    valid = false;
}

// 2. Check spaces
for (let i = 0; i < username.length; i++) {
    if (username[i] === " ") {
        console.log("Invalid: Username must not contain spaces.");
        valid = false;
        break;
    }
}

// 3. Check starting alphabet
let first = username[0];

if (!((first >= 'A' && first <= 'Z') ||
      (first >= 'a' && first <= 'z'))) {
    console.log("Invalid: Username must start with an alphabet.");
    valid = false;
}

// 4. Check at least one number
for (let i = 0; i < username.length; i++) {
    if (username[i] >= '0' && username[i] <= '9') {
        hasNumber = true;
        break;
    }
}

if (hasNumber === false) {
    console.log("Invalid: Username must contain at least one number.");
    valid = false;
}

// 5. Check ending number
let last = username[username.length - 1];

if (last >= '0' && last <= '9') {
    console.log("Invalid: Username must not end with a number.");
    valid = false;
}

// Final result
if (valid === true) {
    console.log("Username is Valid.");
}
else {
    console.log("Username is Invalid.");
}
