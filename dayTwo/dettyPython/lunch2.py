secret_number = 25
while True:

    guess = int(input("Guess the number: "))
    if guess > secret_number:
        print("Too high! Try again.")
    elif guess < secret_number:
        print("Too low! Try again.")
    else:
    
        print("Congratulations! You got it right.")
        break
