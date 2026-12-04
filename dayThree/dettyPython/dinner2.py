# Function to print Fibonacci numbers up to 100
def print_fibonacci(limit):

    first = 0
    second = 1
    while first <= limit:
        print(first)

        next_number = first + second
        first = second
        second = next_number

# Main program
print_fibonacci(100)
