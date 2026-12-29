Bug Reports – AI Debugging Project
Bug Report 1 – bug1.py
File Name: bug1.py
Bug Summary: The Python program contained a syntax error in the conditional statement.
Root Cause: The if a < b statement was missing a colon (:) at the end. Python requires a colon after conditional statements.
Resolution:
AI-Generated Fix: The AI identified the missing colon and suggested adding it after the condition.
Manual Edits: Added an assertion to verify that the function returns the expected result.
Fixed Code: The corrected program runs successfully and returns 16.
Lessons Learned: Python syntax rules must be followed carefully. Even a missing colon can prevent a program from running. Testing the output with assertions helps verify correctness.
Bug Report 2 – bug2.js
File Name: bug2.js
Bug Summary: The JavaScript program calculated the total price and discount incorrectly.
Root Cause: The calculateTotal() function replaced the previous total instead of adding each price. The applyDiscount() function added the discount instead of subtracting it.
Resolution:
AI-Generated Fix: Changed total = prices[i] to total += prices[i] and changed the discount calculation to subtract the discount.
Manual Edits: Added console assertions to verify the total and final price.
Fixed Code: The corrected program returns a total of 100 and a final price of 90.
Lessons Learned: Assignment operators and mathematical operations must be selected carefully. Testing calculations with known values helps identify logical errors.
Bug Report 3 – bug3.py
File Name: bug3.py
Bug Summary: The Python program crashed when trying to access a student at an invalid list index.
Root Cause: The function attempted to access index 10 in a list containing only four elements. This caused an IndexError.
Resolution:
AI-Generated Fix: Added index validation to check whether the requested index is within the valid range.
Manual Edits: Used a valid index (2) for the normal test and added an assertion to check invalid indexes.
Fixed Code: The program returns Murad for index 2 and None for an invalid index.
Lessons Learned: List indexes must always be checked before accessing elements. Input validation prevents runtime errors and makes programs more reliable.
Bug Report 4 – bug4.cpp
File Name: bug4.cpp
Bug Summary: The C++ program accessed an element outside the vector boundaries while calculating the sum.
Root Cause: The for loop used i <= numbers.size() instead of i < numbers.size(). This caused an out-of-bounds access and undefined behavior.
Resolution:
AI-Generated Fix: Changed the loop condition to i < numbers.size().
Manual Edits: Added assertions to test the sum of the vector and the result for an empty vector.
Fixed Code: The program correctly displays the numbers and calculates the sum as 150.
Lessons Learned: Loop boundaries are important when working with arrays and vectors. Using the correct comparison operator prevents out-of-bounds access.
Bug Report 5 – bug5.js
File Name: bug5.js
Bug Summary: The JavaScript program produced incorrect age and salary calculations because string values were used instead of numbers.
Root Cause: The age and salary variables were declared as strings. JavaScript performed string concatenation instead of numerical addition.
Resolution:
AI-Generated Fix: Suggested converting string values into numbers using Number().
Manual Edits: Added console assertions to verify the age and salary calculations.
Fixed Code: The program correctly calculates the next age as 26 and the total salary as 3500.
Lessons Learned: JavaScript is a dynamically typed language, so developers must pay attention to data types. Explicit type conversion helps prevent unexpected results.
Final Conclusion

This project involved identifying, fixing, and testing five different programming bugs across Python, JavaScript, and C++.

The debugging process demonstrated the importance of:

Understanding syntax and logical errors.
Checking array and vector boundaries.
Using correct data types.
Testing code with assertions and expected outputs.
Reviewing AI-generated suggestions and making manual improvements when necessary.

All five bugs were addressed, and corrected code files were organized in the bug_fixes/ directory. The debugging findings and lessons learned are documented in this report.