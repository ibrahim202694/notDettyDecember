function secondLargest(numbers) {
    let largest = numbers[0];
    let second = null;

    for (let num of numbers) {
        if (num > largest) {
            second = largest;
            largest = num;
        }
        else if (num !== largest && (second === null || num > second)) {
            second = num;
        }
    }
    return second;
}
let numbers = [10, 25, 8, 40, 15];
let result = secondLargest(numbers);

console.log("The second largest number is:", result);
