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

printFibonacci(100);
