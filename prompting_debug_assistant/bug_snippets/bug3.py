def get_student(student_list, index):
    return student_list[index]


def display_student(student):
    print("Student:", student)


students = ["Ali", "Aysel", "Murad", "Leyla"]

display_student(students[0])

student = get_student(students, 10)

display_student(student)


def calculate_square(number):
    return number * number


print(calculate_square(5))