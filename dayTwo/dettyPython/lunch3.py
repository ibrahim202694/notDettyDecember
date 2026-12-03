balance = 1000
while True:
    print("\n===== ATM MENU =====")
    print("1. Deposit")
    print("2. Withdraw")
    print("3. Check Balance")
    print("4. Exit")

    choice = int(input("Enter your choice: "))

    if choice == 1:
        deposit = float(input("Enter deposit amount: "))
        if deposit > 0:
            balance += deposit
            print("Deposit successful!")
        else:
            print("Invalid amount.")
    elif choice == 2:
        withdraw = float(input("Enter withdrawal amount: "))
        if withdraw > balance:
            print("Insufficient balance.")
        elif withdraw <= 0:
            print("Invalid amount.")
        else:
            balance -= withdraw
            print("Withdrawal successful!")
    elif choice == 3:
        print("Your balance is:", balance)
    elif choice == 4:
        print("Thank you for banking with us.")
        break
    else:
        print("Invalid choice.")
