// Function to reverse an array in place
function reverseArray(numbers) {
    let left = 0;
    let right = numbers.length - 1;

    while (left < right) {
        // Swap the elements
        let temp = numbers[left];
        numbers[left] = numbers[right];
        numbers[right] = temp;

        left++;
        right--;
    }
}
// Main program
let numbers = [10, 20, 30, 40, 50];
reverseArray(numbers);
console.log("Reversed array:", numbers);
