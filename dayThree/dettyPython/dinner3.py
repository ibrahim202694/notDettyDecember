# Function to reverse an array in place
def reverse_array(numbers):

    left = 0
    right = len(numbers) - 1
    while left < right:

        # Swap the elements
        temp = numbers[left]
        numbers[left] = numbers[right]
        numbers[right] = temp

        left += 1
        right -= 1

# Main program
numbers = [10, 20, 30, 40, 50]
reverse_array(numbers)
print("Reversed array:", numbers)
