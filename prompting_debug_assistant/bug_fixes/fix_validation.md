Fix Validation Report
Bug 1 – bug1_fixed.py
Test Input: a = 13, b = 8
Expected Output: 16
Actual Output: 16
Test Method: Python assertion (assert result == 16)
Result: PASS – The syntax error was fixed and the function returns the correct result.
Manual Tweaks: Added an assertion to verify the result.
Bug 2 – bug2_fixed.js
Test Input: prices = [10, 20, 30, 40], discount = 10%
Expected Output: Total: 100, Final price: 90
Actual Output: Total: 100, Final price: 90
Test Method: JavaScript console assertions.
Result: PASS – The total is calculated correctly and the discount is subtracted.
Manual Tweaks: Added console assertions to verify both calculations.
Bug 3 – bug3_fixed.py
Test Input: students = ["Ali", "Aysel", "Murad", "Leyla"], index = 2
Expected Output: Murad
Actual Output: Murad
Additional Test: index = 10
Expected Output: None
Actual Output: None
Test Method: Python assertions.
Result: PASS – Valid indexes return the correct student, and invalid indexes are handled safely.
Manual Tweaks: Added index validation and assertions.
Bug 4 – bug4_fixed.cpp
Test Input: values = [10, 20, 30, 40, 50]
Expected Output: Sum: 150
Actual Output: Sum: 150
Additional Test: Empty vector.
Expected Output: 0
Actual Output: 0
Test Method: C++ assertions.
Result: PASS – The loop no longer accesses an invalid vector index.
Manual Tweaks: Added assertions for the normal and empty vector cases.
Bug 5 – bug5_fixed.js
Test Input: age = "25", salary = "3000", bonus = 500
Expected Output: Next age: 26, Total salary: 3500
Actual Output: Next age: 26, Total salary: 3500
Test Method: JavaScript console assertions.
Result: PASS – String values are converted into numbers before calculations.
Manual Tweaks: Added Number() conversions and console assertions.
Final Summary
Total bugs fixed: 5
Python files: 2
JavaScript files: 2
C++ files: 1
All five fixes have corresponding test cases.