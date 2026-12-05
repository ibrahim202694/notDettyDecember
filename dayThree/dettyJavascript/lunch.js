function removeDuplicateIn(array) {
    let uniqueArray = [];
    for (let i = 0; i < array.length; i++) {
    
        if (!uniqueArray.includes(array[i])) {
            uniqueArray.push(array[i]);
        }

    }
    return uniqueArray;
}
let numbers = [1, 2, 2, 3, 1];
let result = removeDuplicateIn(numbers);

console.log(result);
