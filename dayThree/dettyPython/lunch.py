def removeDuplicateIn(array):
    uniqueArray = []

    for i in range(len(array)):

        if array[i] not in uniqueArray:
            uniqueArray.append(array[i])

    return uniqueArray

numbers = [1, 2, 2, 3, 1]
result = removeDuplicateIn(numbers)
print(result)
