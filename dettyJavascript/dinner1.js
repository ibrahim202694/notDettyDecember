let pizza_types = {
    "Sapa size": { slices: 4, price: 2500 },
    "Small Money": { slices: 6, price: 2900 },
    "Big boys": { slices: 8, price: 4000 },
    "Odogwu": { slices: 12, price: 5200 }
};
let number_of_people = Number(prompt("Enter the number of people:"));
console.log("\nAvailable Pizza Types:");

for (let pizza in pizza_types) {
    console.log(pizza);
}
let pizza_type = prompt("Enter your pizza type:");
if (pizza_types[pizza_type]) {

    let slices_per_box = pizza_types[pizza_type].slices;
    let price_per_box = pizza_types[pizza_type].price;
    let boxes = Math.floor(number_of_people / slices_per_box);
    
    if (number_of_people % slices_per_box !== 0) {
        boxes++;
    }
    let total_slices = boxes * slices_per_box;
    let leftover_slices = total_slices - number_of_people;
    let total_price = boxes * price_per_box;

    console.log("\n----- PIZZA ORDER SUMMARY -----");
    console.log("Number of people:", number_of_people);
    console.log("Pizza type:", pizza_type);
    console.log("Number of boxes to buy:", boxes);
    console.log("Leftover slices:", leftover_slices);
    console.log("Total price: ₦", total_price);

} else {
    console.log("Invalid pizza type!");
}
