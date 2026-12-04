// Function to print Fibonacci numbers up to 100
function printFibonacci(limit) {

    let first = 0;
    let second = 1;
    while (first <= limit) {

        console.log(first);
        let next = first + second;
        first = second;
        second = next;
    }
}

// Main program
printFibonacci(100);
