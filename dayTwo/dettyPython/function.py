def lovefunc(flower1, flower2):

    if flower1 % 2 == 0 and flower2 % 2 != 0:
        return True
    elif flower1 % 2 != 0 and flower2 % 2 == 0:
        return True
    else:
        return False


print(lovefunc(4, 7))
print(lovefunc(5, 9))
print(lovefunc(2, 8))
