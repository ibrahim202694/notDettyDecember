let secretNumber = 25;
let guess;

do {
    guess = Number(prompt("Guess the number:"));
    if (guess > secretNumber) {
        console.log("Too high! Try again.");
    } else if (guess < secretNumber) {
        console.log("Too low! Try again.");
    } else {
        console.log("Congratulations! You got it right.");
    }
} while (guess !== secretNumber);
