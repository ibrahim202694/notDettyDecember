let numbers = [10, 20, 30, 40, 50];

let value = 30;
let index = -1;

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === value) {
        index = i;
        break;
    }
}
console.log("Index:", index);
