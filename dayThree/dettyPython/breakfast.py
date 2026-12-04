def get_string_lengths(strings):
    result = []

    for word in strings:
        result.append(len(word))

    return result
words = ["apple", "basket", "sand"]
answer = get_string_lengths(words)

print(answer)
