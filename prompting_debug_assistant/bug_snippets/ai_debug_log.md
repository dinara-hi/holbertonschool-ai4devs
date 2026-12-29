AI Debug Log
Bug 1 – bug1.py (Python Syntax Error)

AI Diagnosis:

The code has a syntax error because the if a < b statement is missing a colon (:) at the end. Python requires a colon after an if condition.

Suggested Fix:

Add a colon after if a < b.

python
def my_program(a, b):
    a += 5
    b *= 2

    if a < b:
        small = a
    else:
        small = b
    return small

a = 13
b = 8
print(my_program(a, b))


Alternative Fixes Tested: None.

Result: Fix works as expected. The output is 16.

Bug 2 – bug2.js (JavaScript Calculation Errors)

AI Diagnosis:

There are two logical errors in the code.

In calculateTotal(), total = prices[i] replaces the previous total instead of adding the current price.
In applyDiscount(), the code adds the discount instead of subtracting it.

Suggested Fix:

Change total = prices[i] to total += prices[i].

Change price + (price * discount / 100) to price - (price * discount / 100).

javascript
function calculateTotal(prices) {
    let total = 0;

    for (let i = 0; i < prices.length; i++) {
        total += prices[i];
    }

    return total;
}

function applyDiscount(price, discount) {
    return price - (price * discount / 100);
}

const prices = [10, 20, 30, 40];

const total = calculateTotal(prices);

const finalPrice = applyDiscount(total, 10);

console.log("Total:", total);
console.log("Final price:", finalPrice);


Alternative Fixes Tested: None.

Result: Fix works as expected.

Expected output:

text
Total: 100
Final price: 90

Bug 3 – bug3.py (Python IndexError)

AI Diagnosis:

The problem is that the function get_student() tries to access index 10 in a list that contains only 4 elements.

Valid indexes are 0, 1, 2, and 3. Accessing index 10 causes an IndexError: list index out of range.

Suggested Fix:

Add index validation to prevent accessing an invalid list position. Also, use a valid index when calling the function.

python
def get_student(student_list, index):
    if 0 <= index < len(student_list):
        return student_list[index]
    return None


def display_student(student):
    print("Student:", student)


students = ["Ali", "Aysel", "Murad", "Leyla"]

display_student(students[0])

student = get_student(students, 2)

display_student(student)


Alternative Fixes Tested: Using a valid index instead of 10.

Result: Fix works as expected. The program displays Murad without an IndexError.

Bug 4 – bug4.cpp (C++ Out-of-Bounds Vector Access)

AI Diagnosis:

The problem is in the calculateSum() function. The loop condition uses i <= numbers.size() instead of i < numbers.size().

Vector indexes start at 0. For a vector with 5 elements, valid indexes are 0 to 4. Using <= causes the loop to access an invalid index, resulting in undefined behavior.

Suggested Fix:

Change the loop condition from i <= numbers.size() to i < numbers.size().

cpp
#include <iostream>
#include <vector>
using namespace std;

int calculateSum(vector<int> numbers) {
    int sum = 0;

    for (int i = 0; i < numbers.size(); i++) {
        sum += numbers[i];
    }

    return sum;
}

void displayNumbers(vector<int> numbers) {
    for (int i = 0; i < numbers.size(); i++) {
        cout << numbers[i] << " ";
    }

    cout << endl;
}

int main() {
    vector<int> values = {10, 20, 30, 40, 50};

    displayNumbers(values);

    cout << "Sum: " << calculateSum(values) << endl;

    return 0;
}


Alternative Fixes Tested: Using numbers.at(i) for bounds-checked access with the corrected loop condition.

Result: Fix works as expected. The output is:

text
10 20 30 40 50
Sum: 150

Bug 5 – bug5.js (JavaScript String and Number Type Error)

AI Diagnosis:

The problem is that age and salary are declared as strings instead of numbers.

When JavaScript uses the + operator with strings, it performs string concatenation instead of numerical addition.

As a result:

calculateAge(age) returns "251" instead of 26.
calculateSalary(salary, bonus) returns "3000500" instead of 3500.

Suggested Fix:

Convert the string values into numbers using Number().

javascript
function calculateAge(currentAge) {
    return currentAge + 1;
}

function calculateSalary(salary, bonus) {
    return salary + bonus;
}

const age = Number("25");

const salary = Number("3000");

const bonus = 500;

const nextAge = calculateAge(age);

const totalSalary = calculateSalary(salary, bonus);

console.log("Current age:", age);
console.log("Next age:", nextAge);
console.log("Total salary:", totalSalary);

function displayInformation(name, age) {
    console.log(name + " is " + age + " years old.");
}

displayInformation("Aysel", age);


Alternative Fixes Tested: Using parseInt() instead of Number() to convert the strings into integers.

Result: Fix works as expected.

Expected output:

text
Current age: 25
Next age: 26
Total salary: 3500
Aysel is 25 years old.