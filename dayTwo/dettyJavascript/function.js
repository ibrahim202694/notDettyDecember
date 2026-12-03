function lovefunc(flower1, flower2) {
    if (flower1 % 2 === 0 && flower2 % 2 !== 0) {
        return true;
    } 
    else if (flower1 % 2 !== 0 && flower2 % 2 === 0) {
        return true;
    } 
    else {
        return false;
    }

}
console.log(lovefunc(4, 7));
console.log(lovefunc(5, 9));
console.log(lovefunc(2, 8));
