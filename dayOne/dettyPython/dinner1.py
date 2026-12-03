pizza_types = {
    "Sapa size": {"slices": 4, "price": 2500},
    "Small Money": {"slices": 6, "price": 2900},
    "Big boys": {"slices": 8, "price": 4000},
    "Odogwu": {"slices": 12, "price": 5200}
}

number_of_people = int(input("Enter the number of people: "))

print("\nAvailable Pizza Types:")
for pizza in pizza_types:
    print(pizza)

pizza_type = input("\nEnter your pizza type: ")

if pizza_type in pizza_types:

    slices_per_box = pizza_types[pizza_type]["slices"]
    price_per_box = pizza_types[pizza_type]["price"]
    
    boxes = number_of_people // slices_per_box

    if number_of_people % slices_per_box != 0:
        boxes += 1

    total_slices = boxes * slices_per_box
    leftover_slices = total_slices - number_of_people


    total_price = boxes * price_per_box


    print("\n----- PIZZA ORDER SUMMARY -----")
    print("Number of people:", number_of_people)
    print("Pizza type:", pizza_type)
    print("Number of boxes to buy:", boxes)
    print("Leftover slices:", leftover_slices)
    print("Total price: ₦", total_price)

else:
    print("Invalid pizza type!")
