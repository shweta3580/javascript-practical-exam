
let balance = 10000;
let choice;

do {
    choice = prompt(
        "Welcome to Digital ATM\n" +
        "1. Check Balance\n" +
        "2. Deposit Money\n" +
        "3. Withdraw Money\n" +
        "4. Exit\n" +
        "Enter your choice:"
    );

    switch (choice) {

        case "1":
            console.log("Available Balance: ₹" + balance);
            break;

        case "2":
            let deposit = Number(prompt("Enter deposit amount:"));

            if (deposit > 0) {
                balance = balance + deposit;
                console.log("Money deposited successfully.");
                console.log("Updated Balance: ₹" + balance);
            }
            else {
                console.log("Invalid deposit amount.");
            }
            break;

        case "3":
            let withdraw = Number(prompt("Enter withdrawal amount:"));

            if (withdraw <= 0) {
                console.log("Enter a valid withdrawal amount.");
            }
            else if (withdraw > balance) {
                console.log("Insufficient balance.");
            }
            else if (withdraw % 100 !== 0) {
                console.log("Amount must be a multiple of 100.");
            }
            else {
                balance = balance - withdraw;
                console.log("Withdrawal successful.");
                console.log("Remaining Balance: ₹" + balance);
            }
            break;

        case "4":
            console.log("Thank you for using our ATM.");
            break;

        default:
            console.log("Invalid choice. Please select 1 to 4.");
    }

} while (choice !== "4");
