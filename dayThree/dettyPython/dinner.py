def count_long_words(sentence):
    words = sentence.split()
    count = 0

    for word in words:
        if len(word) > 5:
            count += 1

    return count

# Main program
sentence = input("Enter a sentence: ")
result = count_long_words(sentence)
print("Number of words longer than 5 letters:", result)
