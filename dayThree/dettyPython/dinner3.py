def reverse_array(numbers):

    left = 0
    right = len(numbers) - 1
    while left < right:

        temp = numbers[left]
        numbers[left] = numbers[right]
        numbers[right] = temp

        left += 1
        right 
numbers = [10, 20, 30, 40, 50]
reverse_array(numbers)
print("Reversed array:", numbers)
