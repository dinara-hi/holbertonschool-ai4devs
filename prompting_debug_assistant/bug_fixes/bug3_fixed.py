def get_student(student_list, index): if 0 <= index < len(student_list): return student_list[index] return None

def display_student(student): print("Student:", student)

students = ["Ali", "Aysel", "Murad", "Leyla"]

display_student(students[0])

student = get_student(students, 2) display_student(student)

invalid_student = get_student(students, 10) assert invalid_student is None

assert get_student(students, 2) == "Murad"