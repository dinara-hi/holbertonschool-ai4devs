def my_program(a, b): a += 5 b *= 2

if a < b:
    small = a
else:
    small = b

return small


a = 13 b = 8

result = my_program(a, b) print(result)

assert result == 16