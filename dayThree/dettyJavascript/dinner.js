function countLongWords(sentence) {
    let words = sentence.split(" ");
    let count = 0;

    for (let i = 0; i < words.length; i++) {
        if (words[i].length > 5) {
            count++;
        }
    }
    return count;
}
// Main program
let sentence = prompt("Enter a sentence:");
let result = countLongWords(sentence);
console.log("Number of words longer than 5 letters: " + result);
