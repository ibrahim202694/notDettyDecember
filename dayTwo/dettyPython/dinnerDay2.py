def second_largest(numbers):
    largest = numbers[0]
    second = None

    for num in numbers:
        if num > largest:
            second = largest
            largest = num

        elif num != largest and (second is None or num > second):
            second = num

    return second


numbers = [10, 25, 8, 40, 15]

result = second_largest(numbers)

print("The second largest number is:", result)
