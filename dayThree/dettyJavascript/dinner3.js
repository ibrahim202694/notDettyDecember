function reverseArray(numbers) {
    let left = 0;
    let right = numbers.length - 1;

    while (left < right) {
    
        let temp = numbers[left];
        numbers[left] = numbers[right];
        numbers[right] = temp;

        left++;
        right--;
    }
}
let numbers = [10, 20, 30, 40, 50];
reverseArray(numbers);
console.log("Reversed array:", numbers);
