let balance = 1000;
let choice;
do {
    console.log("\n===== ATM MENU =====");
    console.log("1. Deposit");
    console.log("2. Withdraw");
    console.log("3. Check Balance");
    console.log("4. Exit");
    choice = Number(prompt("Enter your choice:"));
    switch (choice) {
        case 1:
            let deposit = Number(prompt("Enter deposit amount:"));
            if (deposit > 0) {
                balance += deposit;
                console.log("Deposit successful!");
            } else {
                console.log("Invalid amount.");
            }
            break;
        case 2:
            let withdraw = Number(prompt("Enter withdrawal amount:"));
            if (withdraw > balance) {
                console.log("Insufficient balance.");
            } else if (withdraw <= 0) {
                console.log("Invalid amount.");
            } else {
                balance -= withdraw;
                console.log("Withdrawal successful!");
            }
            break;
        case 3:
            console.log("Your balance is: " + balance);
            break;
        case 4:
            console.log("Thank you for banking with us.");
            break;
        default:
            console.log("Invalid choice.");
    }
} while (choice !== 4);
