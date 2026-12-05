numbers = [10, 20, 30, 40, 50]

value = 30
index = -1

for i in range(len(numbers)):
    if numbers[i] == value:
        index = i
        break

print("Index:", index)
