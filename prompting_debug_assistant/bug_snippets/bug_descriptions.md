## Bug 1 – bug1.py

**Intended Behavior:**
Modify two input numbers using arithmetic operations,
compare them, and return the smaller value.

**Issue Type:**
Syntax Error.

**Notes:**
The code contains incorrectly written augmented
assignment operators and a missing colon after
the if condition. These syntax errors prevent
the program from executing.

## Bug 2 – bug2.js

**Intended Behavior:**

Calculate the total price of a list of products and apply
a discount to the total.

**Issue Type:**

Logical Error.

**Notes:**

The total variable is overwritten instead of accumulating
the prices. Also, the discount is added instead of subtracted.

## Bug 3 – bug3.py

**Intended Behavior:**

Retrieve and display a student from a list using an index.

**Issue Type:**

Runtime Exception.

**Notes:**

The program tries to access index 10 in a list that contains
only four elements. This causes an IndexError.

## Bug 4 – bug4.cpp

**Intended Behavior:**

Calculate the sum of all elements in a vector and display them.

**Issue Type:**

Off-by-one Error.

**Notes:**

The loop condition uses <= instead of <.
This causes the program to access an element outside
the vector boundaries.

## Bug 5 – bug5.js

**Intended Behavior:**

Calculate the next age of a person and calculate
their total salary after adding a bonus.

**Issue Type:**

Misuse of Data Types.

**Notes:**

Age and salary are stored as strings instead of numbers.
The addition operator performs string concatenation
instead of numerical addition.