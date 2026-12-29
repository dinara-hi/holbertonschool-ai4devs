Reflection on AI-Assisted Debugging
Introduction

During this project, I used AI to identify, explain, and fix five programming bugs in Python, JavaScript, and C++. The main goal was to understand how artificial intelligence can support the debugging process and evaluate its strengths and limitations. I provided the buggy code to AI, reviewed its explanations, applied the suggested corrections, and tested the updated programs. This experience helped me understand how AI can be a useful programming assistant.

AI Strengths

AI performed well when identifying common syntax and logical errors. The easiest bug for AI to solve was the missing colon in the Python conditional statement. It quickly recognized the syntax error and suggested a simple correction.

The JavaScript calculation bug was also relatively easy to identify. AI correctly explained that the total was being overwritten instead of accumulated. It also identified that the discount was being added rather than subtracted.

Another strength was identifying the C++ vector boundary problem. AI explained why using i <= numbers.size() could cause an out-of-bounds access and suggested changing the condition to i < numbers.size().

Overall, AI provided clear explanations and working solutions. It also helped reduce the time needed to investigate common programming mistakes.

AI Weaknesses

Although AI was helpful, its suggestions still required verification. The most important limitation was that an explanation does not automatically prove that a solution works in every situation.

For example, in the student list problem, changing the index from 10 to 2 would solve the immediate error, but it would not protect the function from future invalid inputs. Adding index validation was a better and more reliable solution.

Similarly, converting strings to numbers in JavaScript solved the calculation problem, but developers should also consider invalid or unexpected input values.

This showed me that AI can identify problems quickly, but its suggestions may need additional improvements.

Human Role

Human judgment was important throughout the project. I needed to review the AI-generated solutions, understand the reasons behind each correction, and decide whether the suggested changes were appropriate.

I also added assertions and additional test cases to verify the corrected programs. Testing an empty vector, an invalid student index, and numerical calculations helped confirm that the fixes handled different situations.

I learned that developers should not blindly copy AI-generated code. They must understand, test, and evaluate every suggested solution.

Conclusion

This project demonstrated that AI can make debugging faster and more accessible, especially when dealing with common syntax and logical errors. It provides useful explanations and helps developers find problems without spending too much time searching manually.

However, AI is not a replacement for human knowledge and critical thinking. Its suggestions must be reviewed and tested before being accepted.

In real-world software development, I believe AI is most effective as a supporting tool. Combining AI assistance with human experience, careful testing, and logical reasoning leads to more reliable and maintainable software.